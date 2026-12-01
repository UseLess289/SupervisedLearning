> [!quote] YOU

Use the teach skill so I can get a solid introduction to the ARP protocol. The main goal is to be able to understand the content of the Ethernet packets sent.


> [!abstract] PI

I'll follow the teach skill: probe your current level first, scope the topic, plan, then teach. Let me start by checking available subagents and probing your knowledge.


> [!question] Quiz
> First, let me locate where your knowledge currently sits. What exactly does a MAC address identify?
>
> 1. A network interface card
> 2. The network the device is attached to
> 3. The card's manufacturer
> 4. A computer as a whole


> [!success] Quiz — correct ✓
> Your answer: 1. A network interface card
> Correct answer: 1
>
> A MAC address is burned into (or assigned to) a specific network interface card, not the machine — one computer with an Ethernet port and a Wi-Fi card has two MAC addresses. The first 3 bytes do encode the manufacturer (OUI), but that's metadata about the address, not what the address identifies. And nothing about a MAC address tells you which network the device is on — it's a flat, location-independent identifier.


> [!abstract] PI

Good — MAC = network interface card, locked in. Now let me fire a researcher subagent to scope the topic (Phase 2 prep) while I continue probing your level.


> [!question] Quiz
> Now, the frame itself — since your goal is to read these packets. What is the first field of an Ethernet II frame?
>
> 1. EtherType field
> 2. Destination MAC address
> 3. The payload
> 4. Source MAC address


> [!success] Quiz — correct ✓
> Your answer: 2. Destination MAC address
> Correct answer: 2
>
> The destination MAC address is the very first field of an Ethernet II frame, before the source MAC and before the EtherType. That's by design: a switch only needs to read this first field to know where to forward the frame — the sooner it appears, the faster hardware can process it.


> [!abstract] PI

Frame anatomy looks solid. Let me push one level deeper on the frame header — the field that tells you what you're actually looking at.


> [!question] Quiz
> An Ethernet frame carries an EtherType value of 0x0806. What does this tell you about the frame?
>
> 1. The frame is 806 bytes long
> 2. The frame is a broadcast
> 3. The payload is an IPv4 packet
> 4. The payload is an ARP packet


> [!success] Quiz — correct ✓
> Your answer: 4. The payload is an ARP packet
> Correct answer: 4
>
> EtherType tells the receiving NIC which upper-layer protocol the payload belongs to. 0x0806 = ARP, 0x0800 = IPv4. It's not a length (that's the separate IEEE 802.3 Length field, and 806 bytes would be encoded differently), and it says nothing about broadcast — broadcast is expressed in the destination MAC field, not here.


> [!abstract] PI

Excellent — the researcher delivered a full RFC 826-verified scope. Before I plan, let me keep mapping your edge (you're on a correct streak, so I'll escalate). Now probing ARP mechanics itself.


> [!question] Quiz
> On a LAN, an ARP request goes out asking "who has IP 192.168.1.5?" Which device sends that request?
>
> 1. The DHCP server
> 2. The Ethernet switch
> 3. The host that owns the queried IP address
> 4. The host that wants the IP-to-MAC mapping


> [!success] Quiz — correct ✓
> Your answer: 4. The host that wants the IP-to-MAC mapping
> Correct answer: 4
>
> The host that wants the mapping is the one that broadcasts the request: it knows the target's IP but not its MAC, and it can't send a unicast frame to a MAC it doesn't know. The host that owns the IP only replies — it's the answerer, not the asker.


> [!abstract] PI

Still all correct — I'll escalate harder. Now the broadcast mechanics: what exactly is in the destination field of the request frame.


> [!question] Quiz
> What goes in the destination MAC field of an ARP request frame's Ethernet header?
>
> 1. 00:00:00:00:00:00 — no destination yet
> 2. ff:ff:ff:ff:ff:ff — delivered to all hosts on the link
> 3. The default gateway's MAC address
> 4. The target's MAC address


> [!success] Quiz — correct ✓
> Your answer: 2. ff:ff:ff:ff:ff:ff — delivered to all hosts on the link
> Correct answer: 2
>
> The requester doesn't know the target's MAC — that's the whole point — so it addresses the frame to ff:ff:ff:ff:ff:ff, the broadcast address: "deliver to every interface on this link." The target's MAC is exactly what's being asked for, so it can't be in the destination field; zeros go in the THA field inside the packet instead. A gateway would be the destination only for off-subnet traffic, and even then the ARP request still broadcasts.


> [!question] Quiz
> Host A (192.168.1.10) sends an IP packet to host B on a different network. The packet is sent over Ethernet. Whose MAC address does A resolve with ARP for this frame?
>
> 1. The default gateway's MAC address
> 2. B's own MAC address
> 3. The switch's MAC address
> 4. The DNS server's MAC address


> [!failure] Quiz — incorrect ✗
> Your answer: 3. The switch's MAC address
> Correct answer: 1
>
> The frame only travels on the local link, and the only MAC reachable from this link that can forward toward another network is the default gateway's. ARP never crosses routers, so it can't resolve B's MAC from here — A's IP stack knows B is off-subnet, so it doesn't even try; it ARPs for the gateway's MAC instead. B's MAC gets resolved later, on B's own link, by the gateway.


> [!abstract] PI

A break — and a diagnostic one: you picked the switch. Let me probe around that to see exactly what's going on before I conclude anything.


> [!question] Quiz
> What does an Ethernet switch read from a frame to decide which port to send it out of?
>
> 1. The TCP port number
> 2. The destination IP address
> 3. The source MAC address
> 4. The destination MAC address


> [!warning] Quiz — cancelled
> (user skipped)
