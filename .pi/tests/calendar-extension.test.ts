import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { test } from "node:test";
import { runScheduleReview } from "../extensions/calendar.ts";
import { saveFsrsIndex } from "../lib/fsrs-index.ts";

test("end-of-session calendar scheduling uses future scheduled cards even when none are due now", async () => {
	const vault = fs.mkdtempSync(path.join(os.tmpdir(), "calendar-extension-"));
	const subjectRoot = path.join(vault, "S7", "Networks");
	const sessions = path.join(subjectRoot, "sessions");
	fs.mkdirSync(sessions, { recursive: true });
	const sessionFile = path.join(sessions, "lesson.md");
	fs.writeFileSync(sessionFile, "---\nconcepts: []\n---\n", "utf8");
	saveFsrsIndex(subjectRoot, {
		"quiz-future-card": {
			stability: 3,
			difficulty: 4,
			reps: 1,
			lapses: 0,
			state: 2,
			last_rating: 3,
			next_review: "2026-12-10T12:00:00.000Z",
			last_review: "2026-12-07T08:00:00.000Z",
			concept: "IPv4",
			updatedAt: "2026-12-07T08:00:00.000Z",
		},
	});

	const posts: any[] = [];
	const fetchImpl = async (_url: string, init?: { method?: string; body?: string }) => {
		if (init?.method === "POST") posts.push(JSON.parse(init.body ?? "{}"));
		return {
			ok: true,
			status: 200,
			json: async () => init?.method === "POST" ? { id: "event-next-review" } : { items: [] },
			text: async () => "",
		};
	};
	const context = {
		sessionManager: {
			getEntries: () => [{ type: "custom", customType: "md-log", data: { file: sessionFile } }],
		},
	};

	try {
		const message = await runScheduleReview(context, {
			now: new Date("2026-12-07T08:00:00.000Z"),
			auth: { accessToken: "test-token", refreshIfNeeded: async () => "test-token" },
			fetchImpl: fetchImpl as any,
		});
		assert.match(message, /2026-12-10/);
		assert.equal(posts.length, 1);
		assert.equal(posts[0].start.dateTime.slice(0, 10), "2026-12-10");
		assert.ok(posts[0].description.includes("IPv4"));
	} finally {
		fs.rmSync(vault, { recursive: true, force: true });
	}
});
