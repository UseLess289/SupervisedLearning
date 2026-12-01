Programmation orientée
     objets en Java
     Jean-Rémy Falleri
                   Intervenant : Jean-Rémy Falleri
●   2000 - CPGE
●   2005 - Diplôme Ingénieur IMT Mines Alès
●   2006 - Master Recherche Informatique Université Montpellier
●   2009 - Doctorat Université de Montpellier
●   2009 - Post-doctorat Inria Lille Nord Europe
●   2010 - Maître de Conférences au département télécommunications de
    l’Enseirb-Matmeca
●   2015 - Habilitation Diriger des Recherches à l’Université de Bordeaux
●   2020 - Membre Junior à Institut Universitaire de France
●   2022 - Professeur au département informatique de l’Enseirb-Matmeca
                         Le module EIN7-PROG1
●   Pré-requis :
     ○ Programmation C
●   On apprend
     ○ Le paradigme objet
     ○ Certaines spécificités de la couche objet Java
     ○ D’autres mécanismes classiques en programmation et la relation qu’ils ont avec
         le paradigme objet
●   On n’apprend pas
     ○ Les fonctionnalités avancées de Java (GUI, J2EE, …)
     ○ Toutes les spécificités de tous les paradigmes objets
                                 Déroulé
●   Séances de cours en CM
     ○ Participation encouragée
●   RDs
     ○ En binôme
     ○ A finir à la maison
     ○ Tests et corrections disponibles
●   Un projet (module EIN7-PROJ3)
     ○ Notation indépendante du module EIN7-PROG1
                    Evaluation

● Cours, TDs
  ○ QCM
  ○ Participation
● Projet
  ○ Soutenance
  ○ Livrables
  Prologue
Un peu d’histoire
                       Quizz

Lequel des deux est le plus vieux :
● Le langage C ?
● La programmation orientée objets ?
Grace Hopper
  What we want is a language that is closer to
  English, so that we can describe the problem
  to the computer.

  I had a running compiler and nobody would
  touch it. They told me computers could only do
  arithmetic.
“Programs must be written for people to read, and
only incidentally for machines to execute”

                                 Harold Abelson
                                     Algol / Fortran
begin                                         program calcul_factorielle
  integer procedure factorial (n);                implicit none
    value n;                                      integer :: x, resultat
    integer n;                                    x = 5
                                                  resultat = factorial(x)
    factorial := if n = 0 then 1 else n *
                                                  print *, "Le resultat est : ", resultat
        factorial(n - 1);
                                              contains
                                                  recursive function factorial(n) result(res)
  integer x, resultat;                                 integer, intent(in) :: n
                                                       integer :: res
  x := 5;
  resultat := factorial(x);                           if (n == 0) then
                                                          res = 1
  outinteger(1, resultat);                            else
end                                                       res = n * factorial(n - 1)
                                                      end if
                                                  end function factorial
                                              end program calcul_factorielle
Simula
     En 1962, Ole-Johan Dahl et Kristen
     Nygaard créent le langage Simula. Les
     langages de l'époque décrivent le monde
     sous forme de procédures séquentielles.
     Ils réalisent qu'il est difficile de
     modéliser des systèmes où plusieurs
     éléments interagissent en même temps.
     Il a l'idée de créer un langage capable de
     décrire directement ces "acteurs" et
     leurs comportements.
                                       Smalltalk
Smalltalk était le composant logiciel de
la vision d’Alan Kay pour le Dynabook,
un ordinateur personnel conçu comme
un média dynamique que l’utilisateur
pouvait programmer. Kay était
convaincu que de tels ordinateurs
transformeraient l’éducation
permettant de simuler et de modéliser
le monde réel.
                     L’industrialisation de la POO
C++
 ● Créé en 1979 par Bjarne Strousup avec comme idée de rajouter des concepts de POO
     au langage C. Langage très populaire dans le domaine des jeux vidéos.
Java
 ● Créé dans les années 90 par James Gosling chez SUN Microsystem initialement pour
     programmer des appareils de domotique.
JavaScript
 ● Créé en 95 par Brendan Eich chez Netscape (un des premiers navigateurs grand
     public) pour introduire de l’interactivité dans les pages web.
  Séance 1
Objets et classes
                       Un canevas
                             Axe des x             1920


                     point



Axe des y                                segment

             point



      1080
                              Exemple de point en C
typedef struct {
   int x;
   int y;
} Point;

void move(Point *p, int x, int y) {                    attributs (champs)
   p->x = x;
   p->y = y;
}                                              x = 0

void display(Point *p) {                        *p
   printf("Point (%d,%d)\n", p->x, p->y);
}
                                               y = 0      identité (adresse)
int main(int argc, char *argv[]) {
   Point *p = malloc(sizeof(Point));
   move(p, 0, 0);
   display(p);
   free(p);
}
© Giphy
                                                          Les objets
                                                                 Point p = new Point();
                              attribut                           p.move(0, 0);
          move()
                                                                 p.display();
          x = 0                          méthode
                                                                 Point t = new Point();
getX()




                     getY()
                                                                 t.move(5, 5);
           *p
                                       identité
          y = 0

         display()
                                           move()
                                           x = 5
                              getX()




                                             *t       getY()       Encapsulation des données
                                            y = 5

                                          display()
                     Un peu de vocabulaire

       Identifiant
Déclaration
                Point p = new Point();              Instanciation

  Type apparent



                      p.move();
         Receveur                        Envoi de message
                                 Les classes
●   Unité de programmation en Java (on ne programme pas directement des objets)
      ○ Un fichier Java → une classe Java
●   Déterminent les caractéristiques des objets
      ○ Liste des attributs
      ○ Liste des constructeurs → instanciation
      ○ Liste des méthodes → envoi de message
●   Servent de moules à objets
     ○ Via les constructeurs et l’utilisation de new new Point();
●   Introduisent de nouveaux types apparents Point p;
●   Les objets sont instances d’une classe
                                     La classe point
class Point { // classe                       Point p = new Point();
  Point() { // constructeur vide, optionnel
  }
}




                                                                   *p




Point.java
                              Attributs et constructeur
class Point { // classe                      Point p = new Point();
  int x; // attribut
  int y; // attribut

    Point() { // constructeur vide
      this.x = 0;
      this.y = 0;
    }
}
                                                                 x = 0

                                                                  *p

                                          Receveur               y = 0




Point.java
                Surcharge de constructeurs (overloading)
class Point {                                 Point p = new Point(2,2);
  int x;
  int y;

    Point() { // constructeur vide
      this(0, 0); // appelle Point(int,int)
    }

    Point(int x, int y) { // surcharge
      this.x = x;                                                 x = 2
      this.y = y;
    }
                                                                   *p
}
                                                                  y = 2




Point.java
                                           Méthodes
class Point {                                    Point p = new Point(2,2);
  int x;                                         p.move(3,3);
  int y;

    …

    void move(int x, int y) { // méthode
      this.x = x;
      this.y = y;                              Receveur          move(int,int)
    }                                                                x = 3
}

                                                                      *p

                                                                     y = 3




Point.java
                                   Getters et setters
class Point {                                 Point p = new Point(2,2);
  int x;                                      p.getX(); // -> 2
  int y;                                      p.setX(6);

    …

    void setX(int x) { // setter
      this.x = x;
    }
                                                                   move()
                                                                   x = 6
    int getX() { // getter




                                                          getX()
      return this.x;




                                                                            getY()
    }                                                               *p

}                                                                  y = 2




Point.java
                                    La classe Segment
class Segment {
  ?

    Segment(?) {
      ?
    }

    void move(int x1, int y1, int x2, int y2) {
      ?
    }
}




Segment.java
© Giphy
                                    La classe Segment
class Segment {                                   Point p = new Point(2, 2);
  Point o;                                        Point t = new Point(3, 3);
  Point d;                                        Segment s = new Segment(p, t);

    Segment(Point o, Point d) {
      this.o = o;
      this.d = d;
    }

    void move(int xO, int yO, int xD, int yD) {
      this.o.move(xO, yO);
      this.d.move(xD, yD);
    }
}




Segment.java
          La délégation (lien a-un)
                            move()

                             x = 3


            move()            *p      Point
            o = *p           y = 3

Segment       *s

            d = *t          move()

                             x = 5

                              *t      Point
                             y = 5
                                 Objets et valeurs primitives
                                                                 Point p = new Point(0,0); // objet
                                                                 p.move(5, 5); // envoi de message

                                             Point               int i = 0; // valeur primitive
                     Objet                                       // les valeurs primitives ne peuvent
          move()                             move()              // pas recevoir de messages
                                                                 int j = i + 5
          o = *p                             x = 3

                                   getX()
getD()




                     getO()




                                                        getY()
            *d                                 *p

          d = *t                              y = 3

         display()                          display()

         Segment          Valeur primitive


                     char byte short int long float double boolean
                              Passage de paramètres

  Les objets sont passés par référence     Les valeurs primitives sont passées par copie



void foo(Point p) {                         void bar(int i) {
   p.move(0, 0);                               i = 0;
}                                           }

Point p = new Point(10, 10);                int i = 20;
foo(p); // après l’appel, p est à (0, 0)    bar(i); // après l’appel, i vaut 20
                                Egalité en Java (==)

     objets comparés par référence          valeurs primitives comparées par valeur



Point p1 = new Point(10, 10);               int i1 = 20;
Point p2 = new Point(10, 10);               int i2 = 20;

p1 == p2; // -> false                       i1 == i2; // -> true
Notation graphique UML
                       Un canevas
                             Axe des x             1920


                     point



Axe des y                                segment

             point



      1080
Un canevas
                               Partage de données
class Disque {
  Point c;
  int r;
  float pi = 3.14;
                                              Disque()
    Disque(Point c, int r) {
      this.c = c;                             pi = 3.14
      this.r = r;
                                                                 Disque()
    }




                                                         1
                                                  *s




                                                       *p
                                          r
                                                                 pi = 3.14




                                           =
    float aire() {




                                                       =
                                              3
      return pi * r * r;




                                                   c




                                                                            2
    }                                                                *s




                                                                          *p
                                                             r
                                                aire()




                                                             =



                                                                          =
}




                                                                 8


                                                                      c
                                                                   aire()
                               Attributs statiques
class Disque {
  Point c;
  int r;
  static float pi = 3.14;                   pi = 3.14

    Disque(Point c, int r) {                 Disque
      this.c = c;
      this.r = r;
    }                                                            instance
                                                                            Disque()
    float aire() {
      return pi * r * r;                                                    c = *p2
    }                                                 Disque()
                                                                              *i
}                                                       c = *p1
                                                                             r = 8
                                                          *s
                                                                             aire()
                                                         r = 3

                                                         aire()
                                  Méthodes statiques
class Disque {                               Disque d = Disque.auHasard(10);
  Point c;
  int r;
  static float pi = 3.14;

    Disque(Point c, int r) {
      this.c = c;                              auHasard()
                                                                        instance
      this.r = r;
    }                                           pi = 3.14                      Disque()

    float aire() {                               Disque                        c = *p1
      return pi * r * r;
    }
                                                                                 *s
    static Disque auHasard(int rMax) {
      // Impossible d’utiliser this ici                                         r = 3
      int r = random(rMax);
                                                                                aire()
      return new Disque(r);
    }
}
                         Point d’entrée
class Main {

    public static void main(String[] args) {
      Point p = new Point(0, 0);
      p.move(2, 2);
      System.out.println(p);
    }

}
      Séance 2
Sous-typage et héritage
Dessiner le canevas
          class Canevas {
            EnsemblePoints points;
            EnsembleSegments segment;

            void rendu(Ecran e) {
              for (Point p : EnsemblePoints) {
                e.pixel(p.getX(), p.getY(),
          p.getCouleur());
              }

                  for (Segment s : EnsembleSegments) {
                    …
                  }
              }

          }
              De nouveaux éléments
                             Axe des x                 1920


                     point



Axe des y                            segment

             point

                                               image
      1080
                                Dessiner le canevas
class Canevas {
  EnsemblePoints points;
  EnsembleSegments segment;
  EnsembleImages images;

    void rendu(Ecran e) {
      for (Point p : EnsemblePoints) {
        …
                                                  nouvel élément
      }                                                  ➡
        for (Segment s : EnsembleSegments) {
          …
                                               modification du code du
        }                                             Canevas
        for (Image s : EnsembleImages) {
          …
        }
    }
}
Polymorphisme par sous-typage
Interface (relation est-un)
                                      Interface en Java
interface Dessinable {                         class Canevas {
  void dessiner(Ecran e); // pas de code!        EnsembleDessinables dessinables;
}
                                                   void rendu(Ecran e) {
class Point implements Dessinable {                  for (Dessinable d : dessinables) {
  int x;                                               d.dessiner(e);
  int y;                                             }
                                                   }
    @Override                                  }
    void dessiner(Ecran e) { … }
}                                              class EnsembleDessinables {
                                                 …
…
                                                   void ajouter(Dessinable d) { … }
class Image implements Dessinable {            }
  int x;
  int y;

    @Override                                            Open-closed principle
    void dessiner(Ecran e) { … }
}
                    Substitution de Liskov

 Un sous-type peut se substituer partout où on attend un de ses
                          super-types
                Dessinable d = new Point();
Type apparent                                        Type réel

 Toute instruction attendant un Dessinable admet un Point!
           dessinables.ajouter(new Point());
          dessinables.ajouter(new Segment());
                                 Liaison tardive
class Main {
  public static void main(String[] args) {
    Dessinable p = new Point();
    Dessinable s = new Segment();

        p.dessiner(new Ecran()); // dessine un point
        s.dessiner(new Ecran()); // dessine un segment
    }
}




                  La bonne définition est choisie à l’exécution
                 Downcasting

👿 Je vois un Dessinable comme un Point (ou Segment)


  Dessinable d = new Point(0,0);
  …
  Point p = (Point) d;
  Segment s = (Segment) d; // erreur à l'exécution



             éviter le downcasting
                            Test de sous-typage
Dessinable d = new Point(0,0);

System.out.println(d instanceof Dessinable);     // true Dessinable <= Dessinable

System.out.println(d instanceof Point);     // true Point <= Dessinable

System.out.println(d instanceof Segment);      // false


if (d instanceof Point) {
     Point p = (Point) d;
     p.move(1,1);
}                                ici le downcast est “sûr”
Duplication
© Giphy
                        Héritage




         move()
         x
getX()




               getY()




          *p
                 c




         y
     getCouleur()
                           On n’hérite pas des constructeurs!
                                      Héritage en Java
class Forme {                                   class Point extends Forme {
  Couleur c;                                      Couleur c;
                                                  int x;
    Couleur getCouleur() {                        int y;
      return this.c;
    }                                               void move(int x, int y) {
                                                      this.x = x;
    Couleur setCouleur(Couleur c) {                   this.y = y;
      this.c = c;                                   }
    }
                                                    Couleur getCouleur() {
    Forme() {                                         return this.c;
      c = new Couleur(0,0,0);                       }
    }
}                                                   Couleur setCouleur(Couleur c) {
                                                      this.c = c;
                                                    }
                                                }
Hiérarchie des classes
                   Redéfinition de méthodes (overriding)
class Object {                   class Forme {                    class Point extends Forme {
                                   Couleur c;                       int x;
    public String toString() {                                      int y;
      …                              @Override
    }                                public String toString() {     @Override
                                       return “Couleur ” + c;       public String toString() {
}                                    }                                return “Point (” + x + “,” +
                                 }                                y + “) ” + super.toString();
                                                                    }
                                                                  }




                 Répétition de la signature dans les sous classes
                     accès à la super méthode via super
                         Héritage et constructeurs
class Forme {                           class Point extends Forme {
  Couleur c;                              int x;
                                          int y;
    Forme(Couleur c) {
      super();                              Point(int x, int y, Couleur c) {
      this.c = c;                             super(c);
    }                                         this.x = x;
}                                             this.y = y;
                                            }

Appel par défaut du constructeur vide       Point() {
                                              this(0, 0, new Couleur(0, 0, 0));
                                            }
                                        }


                                               Appel du super-constructeur
                                            obligatoire en première instruction
Canevas avec interface et héritage
                         Classes et méthodes abstraites
abstract class Forme implements Dessinable {    class Main {
  // ici on ne peut définir dessiner(Ecran e)     public static void main(String[] args) {
  // la classe est donc abstraite                   // Forme est une classe abstraite
  Couleur c;                                        // Elle ne peut pas être instanciée
  …                                                 Dessinable d1 = new Forme();

    // on peut aussi définir des                        // Point est une classe concrète
    // méthodes abstraites comme                        Dessinable d2 = new Point();
    // abstract void foo();                         }
}                                               }

class Point extends Forme {
  …
  // Implémentation obligatoire
  // La classe n’est pas abstraite!
  @Override
  public void dessiner(Ecran e) {
    …
  }
}
                          Redéfinition et sous-typage
class ProducteurForme {                  ProducteurForme p = new ProducteurForme();
  Forme produit() { … }                  Forme e = p.produit();
}
                                         p = new ProducteurPoint();
public class ProducteurPoint extends     Forme e1 = p.produit() // Forme < Point OK!
    ProducteurForme {
  @Override                              p = new ProducteurObject();
  Point produit() { … }                  Forme e2 = p.produit() // Forme > Objet KO!
}

public class ProducteurObject extends     redéfinition covariante du type de
    ProducteurForme {
  @Override                                              retour
}
  Object produit() { … }
                                           un objet produisant une Forme
                                           peut-être remplacé par un objet
                                                produisant un Point
                          Redéfinition et sous-typage
class ConsommateurForme {                ConsommateurForme c = new
  void consomme(Forme f) { … }               ConsommateurForme();
}                                        c.element(new Forme());

class ConsommateurPoint extends          c = new ConsommateurObject();
    ConsommateurForme {                  c.element(new Forme()); // Object < Forme OK!
  @Override
  void consomme(Point f) { … }           c = new ConsommateurPoint();
}                                        c.element(new Forme()); // Point > Forme KO!

class ConsommateurObject extends
    ConsommateurForme {                     redéfinition contravariante des
  @Override
  void consomme(Object f) { … }
                                                      paramètres
}                                         un objet attendant une Forme peut
                                              être remplacé par un objet
                                                 attendant un Object
                            Un détour final
final class Point extends Forme { // ne peut plus être étendue
  final int x; // ne peut être affecté qu’une fois
  final int y; // ne peut être affecté qu’une fois

    final void dessiner(Ecran e) { // ne peut plus être redéfinie
      final int resolutionX = e.getResolutionX(); // ne peut être affecté
      …
    }

}
Un point sur les relations en UML
            Séance 3
Paquetages, visibilités et exceptions
Un peu de rangement
                         Organisation en packages
                                               package racine



                                                    package canevas




package canevas.formes                                package canevas.binary
                              Packages et dossiers
                                              ./Main.java



                                              ./canevas/Canevas.java




./canevas/formes/Point.java                          ./canevas/binary/Mp4Video.java
                       Packages et nom qualifiés
                                        Main




                                               canevas.Axe




canevas.formes.Point                                    canevas.binary.Mp4Video
                              Importation de classes
package canevas;                             package canevas.formes;

public class Axe {                           import canevas.Couleur;
  …
}                                            public class Forme {
                                               // Il faut importer les classes externes
public class Canevas {                         // pour utiliser le nom simple
  // On voit les classes d’un même package     Couleur c;
  // avec le nom simple
  Axe x;                                         …
  …                                          }
}
Visibilités des attributs et méthodes


               class   subclass   package   other

    private    yes       no         no       no

   protected   yes       yes        yes      no

    public     yes       yes        yes     yes

   package     yes       no         yes      no
Quizz


   Dans quels types voit-on :
    ● priv?

   ●    pub?

   ●    pack?

   ●    prot
Quizz


   Dans quels types voit-on :
    ● priv?
        ○   Foo
   ●    pub?
        ○   Foo OtherFoo SubFoo Bar
   ●    pack?
        ○   Bar SubFoo
   ●    prot?
         ○ Foo OtherFoo SubFoo
                             Visibilité et sous-typage
package formes;                             Point p = new Point();
                                            p.move();
class Point {
  void move() { … }                         p = new PublicPoint();
}                                           p.move() // OK! move est plus visible

class PublicPoint extends Point {           p = new PrivatePoint();
  public void move() { … }                  p.move() // KO! move est moins visible
}

class PrivatePoint extends Point {
  private void move() { … }
}                                             on ne peut pas réduire la
                                                       visibilité
                                            en redéfinissant une méthode
                     Visibilités pour les classes
package formes;

class Point {
  // Visible uniquement depuis les autres fichiers du package forme
}

public abstract class Forme {
  // Visible partout
}


                 que deux visibilités pour les classes
              gênant pour les classes utilitaires: internal
               modules pour les visibilités de package
                                     Les erreurs en C
// stdio.h                                     int main() {
// Supprime le fichier filename                  int code = remove(“foo.txt”);
int remove(const char* filename) {               if (code == 0) {
   …                                               // Tout se passe bien
}                                                }
                                                 else {
                                                   // Traitement de l’erreur
                                                 }

         0    -> OK
                                               }


         != 0 -> KO
                errno
                EACCES: access denied
                ENOENT: file does not exist
                EPERM : operation not permitted
                            Limitations
● Pas de garantie d’exhaustivité du traitement
● Il faut traiter l’erreur au plus près du site de l’appel:
   char* fonction_bas_niveau(char* file) {
      int code = remove(file); // Pas assez d’information
   }
● Ou “viraliser” l’erreur le long de la chaîne d’appel
   int fonction_bas_niveau(char* file, char* contenu)
                                       Les exceptions
public class PointInvalide extends Exception     public class Point {
{                                                  int x;
  …                                                int y;

    PointInvalide(int x, int y) {                    Point(int x, int y) throws PointInvalide {
      super(“Point Invalide :” + x + “,” + y);         if (x < 0 || y < 0)
    }                                                    throw new PointInvalide(x, y);
}                                                      this.x = x;
                                                       this.y = y;
                                                     }
                                                 }
                               Gestion d’une exception
                   Sur place                                         Propager

class Segment {                                 class Segment {
  Point origine;                                  Point origine;
  Point destination;                              Point destination;

    Segment(int x1,int y1,int x2,                   Segment(int x1,int y1,int x2,
      int y2) {                                         int y2) throws PointInvalide {
      try {                                           this.origine = new Point(x1, y1);
        this.origine = new Point(x1, y1);             this.destination = new Point(x2, y2);
        this.destination = new Point(x2, y2);       }
      }
      catch (PointInvalide e) {                 }
        System.out.println(e);
      }
    }
}
                   Zoom sur la propagation d’exception


public class Segment {                      public static void main(String[] args) {
  public Segment(int x1,int y1,int x2,        try {
    int y2) throws PointInvalide {              new Segment(1,1,2,-1);
    this.origine = new Point(x1, y1);         }
    this.destination = new Point(x2, y2);     …
  }                                         }
}

public class Point {                        void main(String[])
  public Point(int x, int y) throws
PointInvalide {                               Segment(int,int,int,int) throws PointInvalide
    if (x < 0 || y < 0)
      throw new PointInvalide(this);            Point(int,int) throws PointInvalide
    this.x = x;
    this.y = y;
  }                                             Point(int,int) throws PointInvalide
}
                Choix du gestionnaire d’exception
try {
  new Point(-1, -1);      e:PointInvalide
}
catch (SegmentInvalide e)   { … }
catch (PointInvalide e)     { ✅ } // gestionnaire sélectionné
catch (Exception e)         {    }
                                ?
System.out.println(“hello!”); // pas garanti (return/throw dans catch)




       Le sous-typage sert à mutualiser le traitement d’erreurs
                                  finally
try {
  new Point(?, ?);          e:PointInvalide
}
catch (SegmentInvalide e)     {     }
catch (PointInvalide e)       {   ✅ } // gestionnaire sélectionné
catch (Exception e)           {     }
finally { ✅ }

System.out.println(“hello!”); // pas garanti (return/throw dans catch/finally)



            Finally est exécuté dans tous les cas
     Un return/throw dans le finally “efface” les autres
                     Exception à traitement optionnel
public class PointInvalide extends             ●   NullPointerException
RuntimeException {                                      Point p = null;
                                                        p.move(0,0);
}                                              ●   ArithmeticException
                                                        int i = 3 / 0;
public class Point {
                                               ●   IndexOutOfBoundException
  public Point(int x, int y) throws
PointInvalide {                                         int[] tab = new int[3];
    …                                                   tab[3] = 12;
  }                                            ●   ClassCastException
}                                                       (Point) new Segment();
                                               ●   …
new Point(-1,0); // La VM plante

try {
  new Point(-1,0)
}
catch (Exception e) {} // Exécution du catch
                            Exceptions + sous-typage
class FormeInvalide extends Exception {}       try {
class PointInvalide extends FormeInvalide {}     Forme f = new Point();
                                                 f.foo();
class Forme {                                  }
  void foo() throws FormeInvalide {            catch (FormeInvalide e) {
    …                                            // PointInvalide gérée par ce catch
  }                                              // OK!
}                                              }

class Point extends Forme {
  void foo() throws PointInvalide {
  }                                            try {
                                                 Forme f = new Segment();
}
                                                 f.foo();
                                               }
class Segment extends Forme {                  catch (FormeInvalide e) {
  void foo() {                                   // Pas d’exception possible
  }                                              // OK!
}                                              }
                            Exceptions + sous-typage
class FormeInvalide extends Exception {}       try {
class PointInvalide extends FormeInvalide {}     Forme f = new Point();
                                                 f.foo();
class Forme {                                  }
  void foo() throws FormeInvalide {            catch (FormeInvalide e) {
    …                                            // Exception pas gérée par ce catch
  }                                              // KO!
}                                              }

class Point extends Forme {
  void foo() throws Exception {                On peut uniquement spécialiser
    …
  }                                              les exceptions ou les enlever
}
                                                (les exceptions sont une sorte
                                                       de type de retour)
  Séance 4
Types génériques
                                          Motivation
class Canevas {                                public class ListeDessinables {
  Dessinable[] dessinables;                      Dessinable prends(int index) {
                                                   …
    void dessiner(Ecran e) {                     }
      for (Dessinable d: dessinables) {
        …
                                                   void mets(Dessinable d) {
      }
    }                                                …
}                                                  }
                                               }
class Canevas {
  ListeDessinables dessinables;

    void dessiner(Ecran e) {
      for (Dessinable f: dessinables) {
                                               On ne peut pas réutiliser la liste
      }
        …                                          pour d’autres types 😭
    }
}
                         Solution à base de sous-typage
class Liste {                             Liste l = new Liste();
  Object prends(int index) { … }          // On peut bien ajouter des dessinables
  void mets(Object d) { … }               l.mets(new Point(0,0));
}
                                          // On peut ajouter n’importe quel objet!
                                          l.mets(new String(“foo”);
class Canevas {
  Ensemble objets;
                                          // Pour utiliser les élément il faut un
                                          // downcast
    void dessiner(Ecran e) {
                                          Dessinable d = (Dessinable) l.prends(0);
      for (Objet o: objets) {
        Dessinable d = (Dessinable) o;
      }

}
    }                                          Bonne utilisation non
                                              garantie à la compilation
                                    Types génériques
// Définition                                 // Définition
class Liste {                                 class Liste<T> {
  Object[] elements;                            T[] elements;
  Object prends(int index) { … }                T prends(int index) { … }
  void mets(Object o) { … }                     void mets(T d) { … }
}                                             }

// Utilisation                                // Utilisation
class Canevas {                               class Canevas {
  Liste objets = new Liste();                   Liste<Dessinable> dessinables
                                                  = new Liste<>();
    void dessiner(Ecran e) {
      for (Objet o: objets) {                     void dessiner(Ecran e) {
        Dessinable d = (Dessinable) o;              for (Dessinable d: dessinables) {
        d.dessiner(e);                                d.dessiner(e);
      }                                             }
    }                                             }
}                                             }
                                  Types génériques
// Définition
class Liste<T> {
  T prends(int index) { … }
  void mets(T t) { … }
}
                                                 Il faut imaginer que le
Liste<Dessinable> l = new Liste<>();
                                            paramètre générique fourni à
// Liste<Dessinable> ressemble à:
class Liste<Dessinable> {
                                             l’instantiation est substitué
  Dessinable prends(int index) { … }
  void mets(Dessinable t) { … }
                                            partout dans la définition de
}                                                         la classe
                 Types génériques et valeurs primitives
// Définition
class Liste<T> {
  T prends(int index) { … }
  void mets(T t) { … }                  Des classes permettent de
}
                                          représenter les 8 types
Liste<Byte> b = new Liste<>();
Liste<Boolean> bl = new Liste<>();               primitifs
Liste<Char> c = new Liste<>();
Liste<Short> s = new Liste<>();          Conversion automatique
Liste<Integer> i = new Liste<>();
Liste<Long> l = new Liste<>();
Liste<Float> f = new Liste<>();
                                               (autoboxing)
Liste<Double> d = new Liste<>();
                  Types génériques et polymorphisme
class Liste<T> {                    Liste<Forme> b = new Liste<Point>();
  T prends() { … }
  void mets(T t) { … }              // mets de Liste<Point> attend Point
}                                   b.mets(new Forme());

// Pour une new Liste<Forme>        // prends de Liste<Point> renvoie Point
class Liste<Forme> {                Forme f = b.prends(0);
  Forme prends() { … }
  void mets(Forme t) { … }
}
                                      Liste<Point> n’est pas
// Pour une new Liste<Point>
class Liste<Point> {                       sous type de
  Point prends() { … }
  void mets(Point t) { … }
                                         Liste<Forme>
}
                  Types génériques et polymorphisme
class Liste<T> {                         Liste<Point> b = new HelloListe<Point>();
  T prends() { … }
  void mets(T t) { … }                   // mets de HelloListe<Point> attend Point
}                                        b.mets(f);

class HelloListe<T> extends Liste<T> {   // prends de HelloListe<Point> renvoie Point
  String sayHello() { … }                Forme f = b.prends(0);
}




                                           HelloListe<T> est sous
                                              type de Liste<T>
                              Types génériques bornés
class Liste<T> {                           Liste<Forme> l1 = new Liste<Forme>();
  T prends() { … }                         Liste<Point> l2 = new Liste<Point>();
  void mets(T t) { … }
                                           // Impossible d’ajouter l2 dans l1
    void concatDe(Liste<T> l) {            l1.concatDe(l2);
      for (T t: l) {
        this.mets(t);

    }
      }
                                             Liste<Point> pas sous
}                                            type de Liste<Forme>
                              Types génériques bornés
class Liste<T> {                                Liste<Forme> l1 = new Liste<Forme>();
  T prends() { … }                              Liste<Point> l2 = new Liste<Point>();
  void mets(T t) { … }
                                                // Forme = T, Point = E, Point extends Forme
    <E extends T> void concatDe(Liste<E> l) {   l1.concatDe(l2);
      for (E t: l) {
        this.mets(t);

    }
      }
                                                    <E extends T>
}
                                                 Liste<E> est sous type de
                                                       Liste<T>
                      Types génériques bornés: wildcard
class Liste<T> {                                  Liste<Forme> l1 = new Liste<Forme>();
  T prends() { … }                                Liste<Point> l2 = new Liste<Point>();
  void mets(T t) { … }
                                                  // T = Forme, ? = Point, Point extends Forme
    void concatDe(Liste<? extends T> l) {         l1.concatDe(l2);
      // les éléments de l sont sous-types de T
      for (T t: l) {
        this.mets(t);
      }                                           On a pas besoin de manipuler
}
    }
                                                               E
                         Wildcard
class Liste<T> {               Liste<?> b = new Liste<Point>();
  T prends() { … }
  void mets(T t) { … }         // Erreur à la compilation
}                              b.mets(new Point());
                               b.mets(new Forme());
                               b.mets(new Object());

                               // Fonctionne
                               b.mets(null);
                               Object o = b.prends(0);



                                Liste<?> est sous type de
                                toutes les listes, erreur à la
                                 compilation lors du mets
                                   Wildcard
class Liste<T> {                         Liste<?> b = new Liste<Point>();
  T prends() { … }
  void mets(T t) { … }                   // Erreur à la compilation
}                                        // Aucune classe sous-type de CAPTURE
                                         b.mets(new Point());
// Liste<?> équivalent à                 b.mets(new Forme());
// Liste<CAPTURE extends Object>         b.mets(new Object());
class Liste<CAPTURE> {                   // Fonctionne car null membre de tous types
  CAPTURE prends() { … }                 b.mets(null);
  void mets(CAPTURE t) { … }             // Fonctionne car Object supertype de CAPTURE
}                                        Object o = b.prends(0);
                              Types génériques bornés
class Liste<T> {                           Liste<Forme> l1 = new Liste<Forme>();
  T prends() { … }                         Liste<Point> l2 = new Liste<Point>();
  void mets(T t) { … }
                                           // Impossible d’ajouter l2 dans l1
    void concatDans(Liste<T> l) {          l2.concatDans(l1);
      for (T t: this) {
        l.mets(t); // attends un T

    }
      }
                                             Liste<Point> pas sous
}
                                             type de Liste<Forme>
                              Types génériques bornés
class Liste<T> {                                  Liste<Forme> l1 = new Liste<Forme>();
  T prends() { … }                                Liste<Point> l2 = new Liste<Point>();
  void mets(T t) { … }

    void concatDans(Liste<? super T> l) {         l2.concatDans(l1);
      for (T t: this) {
        l.mets(t); // attends un supertype de T
      }
    }

}
PECS Producers extends Consumers super




                                    © Andrey Turkin
 Séance 5
Les collections
                                       Les tableaux
String[] a = new String[1];
a[0] = “foo”;

for (int i = 0; i < a.length; i++) {
  System.out.println(a[i]);
}

a[2] = “bar”; // ArrayOutOfBoundException
                                                 Les tableaux sont de taille
String[] b = new String[]{“a”, “b”, “c”};
                                                  fixe, ce ne sont pas des
for (String s : b} {
                                                           classes
  System.out.println(s);
}
Les collections en Java
                          Collection, Itérateur et Itérable
interface Iterable<E> {
  Iterator<E> iterator();
}

interface Iterator<E> {
  boolean hasNext();
  E next();
  boolean remove();
                                                La collection permet de
}
                                                 contenir, l’itérateur de
interface Collection<E> extends Iterable<E> {
  boolean add(E element);
                                                        parcourir
  boolean remove(Object element);
  int size();
}
Ajout et suppression




                       JDK’s Javadoc
Ajout et suppression




                       JDK’s Javadoc
                                       Parcours
Collection<String> c = …                     interface Iterable<E> {
Iterator<String> it = c.iterator();            Iterator<E> iterator();
                                             }
while (it.hasNext()) {
  String current = it.next();                interface Iterator<E> {
  System.out.println(current);                 boolean hasNext();
  current.remove();                            E next();
  // ConcurrentModificationException           boolean remove();
  c.add(“bar”);                              }
}
                                             interface Collection<E> extends Iterable<E> {
// équivalent                                  boolean add(E element);
for (String current : c) {                     boolean remove(Object element);
  System.out.println(current);                 int size();
}                                            }
                                        Queue
Queue<String> q = new ArrayDeque<>();       interface Collection<E> extends Iterable<E> {
                                              boolean add(E element);
l.add(“a”);                                   boolean remove(Object element);
l.add(“b”);                                   int size();
l.add(“c”);                                 }

l.element(); // “c”                         interface Queue<E> extends Collection<E> {
l.remove(); // “c”                            boolean add(E element);
l.remove(); // “b”                            E element();
l.remove(); // “a”                            E remove();
                                            }
l.remove(); // NoSuchElementException

for (String s: q) {
  System.out.println(q);
}
                                        Deque
Deque<String> q = new ArrayDeque<>();       interface Queue<E> extends Collection<E> {
                                              boolean add(E element);
l.addLast(“a”);                               E element();
l.add(“b”);                                   E remove();
l.addLast(“c”);                             }
l.addFirst(“d”); // [d, a, b, c]
                                            interface Deque<E> extends Queue<E> {
l.element(); // “c”                           void addFirst(E element);
l.getLast(); // “c”                           void addLast(E element);
l.getFirst(); // “d”                          E getFirst();
l.removeFirst(); // “d”                       E getLast();
l.removeLast(); // “c”                        E removeFirst();
l.remove(); // “b”                            E removeLast();
l.removeLast(); // “a”                      }

l.remove(); // NoSuchElementException
Queue et Deque sans exceptions




                                 JDK’s Javadoc
                                         Les listes
List<String> l = new ArrayList<>();             interface Collection<E> extends Iterable<E> {
// l = new LinkedList<>();                        boolean add(E element);
                                                  boolean remove(Object element);
l.add(“a”);                                       int size();
l.add(“b”);                                     }
l.add(“b”);
l.add(0, “c”);                                  interface List<E> extends Collection<E> {
                                                  void add(int index, E element);
System.out.println(l) // [c, a, b , b]            void remove(int index);
                                                }
for (int i = 0; i < l.size(); i++) {
  System.out.println(l.get(i));
}

for (String s : l) {
  System.out.println(s);
}
                                        Les listes
List<Integer> l = new ArrayList<>();           interface Collection<E> extends Iterable<E> {
// l = new LinkedList<>();                       boolean add(E element);
                                                 boolean remove(Object element);
l.add(1);                                        int size();
l.add(2);                                      }
l.add(2);
l.add(0, 0);                                   interface List<E> extends Collection<E> {
                                                 void add(int index, E element);
System.out.println(l) // [0, 1, 2, 2]            void remove(int index);
                                               }
for (int i = 0; i < l.size(); i++) {
  System.out.println(l.get(i));
}
Opération en batch




                     JDK’s Javadoc
                                     Les ensembles
Set<String> s = new HashSet<>();             interface Set<E> extends Collection<E> {
                                             }
s.add(“c”);
s.add(“a”);                                  class Point {
s.add(“b”);                                    boolean equals(Object other) {
s.add(“z”);                                      …
s.add(“b”);                                    }

                                                 int hashCode() {
// ordre de parcours non garanti                   …
System.out.println(s); // [z, a, b, c]           }
                                             }
Equals et hashCode pour String




                                 OpenJDK source
                                     Les ensembles
Set<Point> s = new HashSet<>();                 class Point {
                                                  boolean equals(Object other) {
s.add(new Point(0,0);                               if (other == this)
s.add(new Point(0,0);                                 return true;
s.add(new Point(1,0);                               else if (other == null || !(other
s.add(new Point(0,1);                           instanceof Point))
                                                      return false;
                                                    else
// ordre de parcours non garanti                      return x == other.x && y == other.y;
System.out.println(s); // [(0,0),(1,0),(0,1)]     }

                                                    int hashCode() {
                                                      return x + 31 * y;
                                                    }
                                                }
                           Comparable et comparator
String s1 = “a”;                         interface Comparable<T> {
String s2 = “b”;                           // < 0 -> this < other
                                           // > 0 -> this > other
s1.compareTo(s2); // < 0                   // = 0 -> this = other
s2.compareTo(s1); // > 0                   int compareTo(T other);
s1.compareTo(s1); // = 0                 }

                                         interface Comparator<T> {
                                           // < 0 -> element < other
                                           // > 0 -> element > other
                                           // = 0 -> element = other
                                           int compare(T element, T other);
                                         }
                                  Classes anonymes
Comparator<Point> c = new Comparator<>() {   interface Comparable<T> {
  public int compare(Point p1, Point p2) {     // < 0 -> this < other
     if (p1.x != p2.x)                         // > 0 -> this > other
       return Integer.compare(p1.x, p2.x);     // = 0 -> this = other
     else if (p1.y != p2.y)                    int compareTo(T other);
       return Integer.compare(p1.y, p2.y);   }
     else
       return 0;                             interface Comparator<T> {
   }                                           // < 0 -> element < other
};                                             // > 0 -> element > other
                                               // = 0 -> element = other
Point p1 = new Point(1, 2);                    int compare(T element, T other);
Point p1 = new Point(1, 3);                  }
c.compare(p1, p2); // -1
                            Les ensembles ordonnés
SortedSet<String> s = new TreeSet<>();         interface SortedSet<E> extends Collection<E>
                                               {
s.add(“c”);                                      SortedSet<E> subSet(E from, E to);
s.add(“a”);                                    }
s.add(“b”);
s.add(“z”);
s.add(“b”);



// ordre de parcours spécifié par Comparable
System.out.println(s); // [a, b, c, z]

Set<String> l = s.subSet(“b”, “z”);
System.out.println(l); // [b, c]

l.add(“e”);
System.out.println(s); // [a, b, c, e, z]
Tri et comparaison de tableaux




    java.utils.Arrays
                                 JDK’s Javadoc
   Tri et copie de liste




java.utils.Collections     JDK’s Javadoc
                                          Les maps
Map<String,String> m = new HashMap<>();         interface Map<K,V> {
                                                  V put(K key, V value);
m.put(“foo”, “1”);                                V get(K key);
m.put(“foo”, “2”);                                Collection<V> values();
m.put(“bar”: “1”);                                Set<K> keySet();
                                                  boolean containsKey(Object key);
// ordre de parcours non garanti                  boolean containsValue(Object value);
for (String key: m.keySet()) {                  }
  System.out.println(m.get(key));
}

// ordre de parcours non garanti
for (String value: m.values()) {
  System.out.println(m.get(key));
}
                                Les maps ordonnées
SortedMap<String,String> m = new TreeMap<>();   interface SortedMap<K,V> extends Map<K,V> {
                                                  SortedMap<K,V> subMap(K from, K to);
m.put(“foo”, “1”);                              }
m.put(“foo”, “2”);
m.put(“bad”, “3”);
m.put(“bar”, “4”);
m.put(“baz”, “5”); //

// ordre de parcours dans l’ordre des clées
// bad -> 3, bar -> 4, baz -> 5, foo -> 2
for (String key: m.keySet()) {
  System.out.println(m.get(key));
}

// bar -> 4, baz -> 5
SortedMap<String,String> s
    = m.subMap(“bar”,”foo”);
         Séance 6
Lambdas et Méta-programmation
                        Programmation fonctionnelle
Comparator<Point> c = new Comparator<>() {
  public int compare(Point p1, Point p2) {
     if (p1.x != p2.x)
       return Integer.compare(p1.x, p2.x);
     else if (p1.y != p2.y)
       return Integer.compare(p1.y, p2.y);
     else
       return 0;

};
   }
                                             Ressemble à une lambda 🤔
Point p1 = new Point(1, 2);
Point p1 = new Point(1, 3);
c.compare(p1, p2); // -1
                        Programmation fonctionnelle
Comparator<Point> c = (p1, p2) -> {
  if (p1.x != p2.x)
    return Integer.compare(p1.x, p2.x);
  else if (p1.y != p2.y)
    return Integer.compare(p1.y, p2.y);
  else
    return 0;
};

Point p1 = new Point(1, 2);
                                          Ecrivons une lambda 😏
Point p1 = new Point(1, 3);
c.compare(p1, p2); // -1
Functional Interface




                       JDK’s Javadoc
                                     Syntaxe
() -> System.out.println(“hello”);

(int i) -> i++;

i -> i++;

(Point p1, Point p2) -> {
   p1.move(0,0);
   p2.move(0,0);
                                               Il existe plusieurs variantes
};                                                      syntaxiques
                   Les interfaces fonctionnelles du JDK
interface Predicate<T> {               interface BiPredicate<T,U> {
  boolean test(T t);                     boolean test(T t, U u);
}                                      }

interface Consumer<T> {                interface BiFunction<T,U,R> {
  void accept(T t);                      R apply(T t, U u);
}                                      }

interface Supplier<T> {                interface BiConsumer<T,U> {
  T get();                               void accept(T t, U u);
}                                      }

interface Function<T,R> {              …
  R apply(T t);
}                                      interface IntToDoubleFunction {
                                         double apply(int i);
                                       }
                               Exemples d’utilisation
IntPredicate gt10 = i -> i > 10;
gt10.test(8); // false
gt10.test(13); // true

Consumer<String> print
    = s -> System.out.println(s);
print.accept(“foo”);

Function<String,String> up
                                             Il existe plusieurs variantes
    = s -> s.toUpperCase();
up.apply(“foo”); // “FOO”
                                                      syntaxiques
Supplier<String> ans = () -> “42”;
ans.get() // “42”
                            Références de méthodes
Comparator<Integer> c = Integer::compare;
Comparator<Integer> c
    = (i1, i2) -> Integer.compare(i1, i2);

BiFunction<String,String,String> f
    = String::concat;
BiFunction<String,String,String> f
    = (s1, s2) -> s1.concat(s2);

String foo = “foo”;
                                                Évite l’écriture de lambdas
Function<String,String> concat = foo::concat;
Function<String,String> concat
    = s -> foo.concat(s);

IntFunction<Axe> create = Axe::new;
IntFunction<Axe> create = i -> new Axe(i);
Meta-programmation




                     Wikipedia
Chargement de classes




                        medium.com/@wakefulinsomnia
Chargement de classes




                        medium.com/@wakefulinsomnia
                   Récupérer la référence à une classe
// Référence dynamique
Class<?> cls
    = Class.forName(“TestPoint”);

// Récupérer depuis la classe
cls = TestPoint.class;

// Récupérer depuis un objet
TestPoint p = new TestPoint();
p.getClass();
Naviguer une classe
                       Construction réflexive d’objets
Class<?> cls = Class.forName(“TestPoint”);

Constructor<?> cst = cls.getContstructor();
Object obj = cst.newInstance();
                      Invocation réflexive de méthode
Class<?> cls = Class.forName(“TestPoint”);

Constructor<?> cst = cls.getContstructor();
Object o = cst.newInstance();

for(Method m :
    o.getClas().getDeclaredMethods()) {
  if (m.getName().startsWith(“test”)) {
    try {
      m.invoke(obj);
    }
    catch (Exception e) {}
  }
}
                           Accès réflexif aux attributs
Class<?> cls = Class.forName(“TestPoint”);

Constructor<?> cst = cls.getContstructor();
Object o = cst.newInstance();

for (Field f :
    o.getClass().getDeclaredFields()) {
  f.canAccess(o);
}
                    Remerciements
●   Cédric Teyton
●   Alan Charpentier
●   Mohamed Ameziane Oumaziz
●   Floréal Morandat
●   Thomas Degueule
●   David Renault

