"use client";
import Image from "next/image";
import { FaLinkedin, FaGithub, FaFacebook, FaYoutube, FaBars } from "react-icons/fa";
import { FaPython, FaHtml5, FaCss3Alt, FaNodeJs, FaAngular } from "react-icons/fa";
import { SiTensorflow, SiNextdotjs, SiFlutter } from "react-icons/si";
import { GiArtificialIntelligence } from "react-icons/gi";
import { MdDesignServices } from "react-icons/md";
import styles from "./css/about.module.css";
import serviceStyles from "./css/services.module.css";
import skillStyles from "./css/skills.module.css";
import projectStyles from "./css/projects.module.css";
import contactStyles from "./css/contact.module.css";
import ContactForm from "./components/contactForm";
import Homestyles from "./css/home.module.css";
import { useState, useRef, useEffect, type PointerEvent } from "react";

// Photo détourée (PNG à fond transparent)
const PHOTO_SRC = "/images/image.png";

function HomeSection() {
  const heroRef = useRef<HTMLElement>(null);

  // Auto-ajustement : on mesure la zone non transparente du PNG, puis on l'agrandit
  // pour que la personne remplisse le cadre, même si l'image a de grandes marges vides.
  const [fit, setFit] = useState<{ h: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const fallback = { h: 100, x: 50, y: 0 };
    const img = new window.Image();
    img.src = PHOTO_SRC;
    img.onload = () => {
      try {
        const Wi = img.naturalWidth;
        const Hi = img.naturalHeight;
        const k = Math.min(1, 300 / Math.max(Wi, Hi));
        const w = Math.max(1, Math.round(Wi * k));
        const h = Math.max(1, Math.round(Hi * k));

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return setFit(fallback);
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;

        let x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3] > 30) {
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
          }
        }
        if (x1 < 0) return setFit(fallback);

        // zone occupée par la personne, en fractions de l'image (0 → 1)
        const bx0 = x0 / w, bx1 = (x1 + 1) / w;
        const by0 = y0 / h, by1 = (y1 + 1) / h;

        // le cadre photo est au format 4:5 (largeur = 0,8 × hauteur)
        const bboxAspect = ((bx1 - bx0) * Wi) / ((by1 - by0) * Hi);
        const fill = 0.98 * Math.min(1, 0.8 / bboxAspect);

        setFit({
          h: (fill / (by1 - by0)) * 100, // hauteur de l'image en % du cadre
          x: ((bx0 + bx1) / 2) * 100,    // centre horizontal de la personne
          y: (1 - by1) * 100,            // marge vide sous la personne
        });
      } catch {
        setFit(fallback);
      }
    };
    img.onerror = () => setFit(fallback);
  }, []);

  // La souris déplace les couches à des vitesses différentes (effet de profondeur)
  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const el = heroRef.current;
    if (!el) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 → 1
    const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1 → 1
    el.style.setProperty("--px", x.toFixed(3));
    el.style.setProperty("--py", y.toFixed(3));
  };

  const handleLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className={Homestyles.home}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className={Homestyles.bgGrid} aria-hidden="true" />
      <div className={Homestyles.glow} aria-hidden="true" />

      <h1 className={Homestyles.bigName} aria-label="Thècle Nathalie">
        <span className={Homestyles.nameInner}>Nathalie</span>
      </h1>

      <div className={Homestyles.layout}>
        <div className={Homestyles.colLeft}>
          <div className={`${Homestyles.statusBadge} ${Homestyles.fade1}`}>
            <span className={Homestyles.statusDot} />
            Disponible pour des missions
          </div>

          <p className={`${Homestyles.role} ${Homestyles.fade2}`}>
            Data Analyste • Data Scientist
          </p>

          <p className={`${Homestyles.lead} ${Homestyles.fade3}`}>
            Je transforme les données en décisions, les idées en solutions et les projets en résultats concrets.
          </p>
        </div>

        <div className={Homestyles.photoWrap}>
          <div className={Homestyles.photoParallax}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PHOTO_SRC}
              alt="Thècle Nathalie"
              className={Homestyles.cutout}
              draggable={false}
              style={
                fit
                  ? {
                      height: `${fit.h}%`,
                      transform: `translate(-${fit.x}%, ${fit.y}%)`,
                      opacity: 1,
                    }
                  : undefined
              }
            />
          </div>

          <div className={Homestyles.chipLayer} aria-hidden="true">
            <div className={`${Homestyles.chip} ${Homestyles.chipA}`}>
              <i />
              <span>Data & IA</span>
            </div>
            <div className={`${Homestyles.chip} ${Homestyles.chipB}`}>
              <i />
              <span>Business Insights</span>
            </div>
            <div className={`${Homestyles.chip} ${Homestyles.chipC}`}>
              <i />
              <span>Solutions digitales</span>
            </div>
          </div>
        </div>

        <div className={Homestyles.colRight}>
          <div className={Homestyles.topIcons}>
            <a href="https://www.linkedin.com/in/thècle-nathalie-916244433" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://github.com/A-Thecle" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.facebook.com/thecle.nathalie.3/?locale=fr_FR" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebook />
            </a>
          </div>

          <a href="#projects" className={Homestyles.viewCV}>
            Voir mes projets <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  // ÉTAT DU MENU MOBILE
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#112240] text-white">
      {/* BARRE DE NAVIGATION */}
      <nav className={Homestyles.navbar}>
        <div className={Homestyles.logo}>
          Tech_<span>Thècle</span>
        </div>

        {/* MENU HAMBURGER */}
        <div className={Homestyles.menuIcon} onClick={() => setMenuOpen(!menuOpen)}>
          <FaBars />
        </div>

        <ul className={`${Homestyles.navLinks} ${menuOpen ? Homestyles.activeMenu : ""}`}>
          <li className={Homestyles.active}><a href="#home">Accueil</a></li>
          <li><a href="#competition">Compétitions</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#skills">Compétences</a></li>
          <li><a href="#projects">Projets</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* ================= SECTION ACCUEIL ================= */}
      <HomeSection />



{/* SECTION COMPÉTITIONS */}
<section id="competition" className={styles.about}>
  <div className={styles.container}>

    <div className={styles.textContent}>
      <span className={styles.sectionEyebrow}>
        <span className={styles.eyebrowLine}></span>
        MON PARCOURS
      </span>

      <h2 className={styles.sectionTitle}>
        Compétitions <span>& Distinctions</span>
      </h2>

      <p className={styles.intro}>
        Participer à des compétitions technologiques m'a permis de mettre
        en pratique mes compétences en analyse de données, intelligence
        artificielle, développement logiciel et résolution de problèmes
        dans des environnements exigeants et stimulants.
      </p>
    </div>

    <div className={styles.timelineWrapper}>
      <div className={styles.timelineLine}></div>

      <div className={styles.timeline}>

        {/* COMPÉTITION 1 */}
        <article className={`${styles.timelineItem} ${styles.itemTop}`}>
          <div className={styles.timelinePoint}>01</div>

          <div className={styles.timelineCard}>
            <div className={styles.timelineImage}>
              <Image
                src="/images/third.jpeg"
                alt="Madagascar Data Science Regional Hackathon"
                fill
                sizes="(max-width: 768px) 280px, 320px"
                className={styles.cardImage}
              />
              <span className={styles.awardBadge}>🥉 3ème place</span>
            </div>

            <div className={styles.cardContent}>
              <span className={styles.cardCategory}>DATA SCIENCE</span>
              <h3>Madagascar Data Science Regional Hackathon 2026</h3>
              <p>
                Distinguée à la 3ème place avec l'équipe Quantix lors
                du hackathon organisé par Hack4Dev dans le cadre de SakaITany.
              </p>
              <p>
                Projet de classification de l'âge des bâtiments à partir
                d'images satellitaires, avec entraînement sur Madrid et
                test sur Amsterdam.
              </p>
            </div>
          </div>
        </article>

        {/* COMPÉTITION 2 */}
        <article className={`${styles.timelineItem} ${styles.itemBottom}`}>
          <div className={styles.timelinePoint}>02</div>

          <div className={styles.timelineCard}>
            <div className={styles.timelineImage}>
              <Image
                src="/images/certificat.jpg"
                alt="Excel Productivity Challenge"
                fill
                sizes="(max-width: 768px) 280px, 320px"
                className={styles.cardImage}
              />
              <span className={styles.awardBadge}>🥈 2ème place</span>
            </div>

            <div className={styles.cardContent}>
              <span className={styles.cardCategory}>DATA ANALYSIS</span>
              <h3>Excel Productivity Challenge</h3>
              <p>
                Distinguée lors de l'Ivo Egnana Tech Meeting organisé
                par Youth Computing.
              </p>
              <p>
                Une compétition axée sur l'analyse de données, la logique
                décisionnelle et la maîtrise avancée d'Excel.
              </p>
            </div>
          </div>
        </article>

        {/* COMPÉTITION 3 */}
        <article className={`${styles.timelineItem} ${styles.itemTop}`}>
          <div className={styles.timelinePoint}>03</div>

          <div className={styles.timelineCard}>
            <div className={styles.timelineImage}>
              <Image
                src="/images/CTF.jpg"
                alt="Symposium National de la Cybersécurité"
                fill
                sizes="(max-width: 768px) 280px, 320px"
                className={styles.cardImage}
              />
              <span className={styles.awardBadge}>🏆 Prix de la Mixité</span>
            </div>

            <div className={styles.cardContent}>
              <span className={styles.cardCategory}>CYBERSÉCURITÉ & IA</span>
              <h3>Symposium National de la Cybersécurité</h3>
              <p>
                Lauréate lors du symposium organisé par CIRT-MDG.
              </p>
              <p>
                Challenge de 24 heures : conception d'une application
                intelligente pour l'agriculture malgache, capable de
                détecter les maladies du riz, du manioc et du maïs.
              </p>
            </div>
          </div>
        </article>

        {/* COMPÉTITION 4 */}
        <article className={`${styles.timelineItem} ${styles.itemBottom}`}>
          <div className={styles.timelinePoint}>04</div>

          <div className={styles.timelineCard}>
            <div className={styles.timelineImage}>
              <Image
                src="/images/shedevs.jpg"
                alt="Smart City Hackathon"
                fill
                sizes="(max-width: 768px) 280px, 320px"
                className={styles.cardImage}
              />
              <span className={styles.awardBadge}>🚀 Hackathon 24h</span>
            </div>

            <div className={styles.cardContent}>
              <span className={styles.cardCategory}>SMART CITY</span>
              <h3>Smart City Hackathon</h3>
              <p>
                Participation à un hackathon de 24 heures organisé
                par Youth Computing.
              </p>
              <p>
                Réalisation d'un prototype visant à transformer
                Fianarantsoa en une ville intelligente.
              </p>
            </div>
          </div>
        </article>

        {/* COMPÉTITION 5 */}
        <article className={`${styles.timelineItem} ${styles.itemTop}`}>
          <div className={styles.timelinePoint}>05</div>

          <div className={styles.timelineCard}>
            <div className={styles.timelineImage}>
              <Image
                src="/images/Ako.jpg"
                alt="Hackathon interne ENI Fianarantsoa"
                fill
                sizes="(max-width: 768px) 280px, 320px"
                className={styles.cardImage}
              />
              <span className={styles.awardBadge}>🏆 Top 6 / 14</span>
            </div>

            <div className={styles.cardContent}>
              <span className={styles.cardCategory}>DÉVELOPPEMENT</span>
              <h3>Hackathon interne — ENI Fianarantsoa</h3>
              <p>
                Participation au Dev Hunt organisé par l'ENI Fianarantsoa.
              </p>
              <p>
                Développement en 24 heures d'une solution destinée
                à motiver les étudiants à concrétiser leurs projets.
              </p>
            </div>
          </div>
        </article>

      </div>
    </div>

    <div className={styles.buttonContainer}>
      <a href="#projects" className={styles.btn}>
        Découvrir mes projets <span>↗</span>
      </a>
    </div>

  </div>
</section>




      {/* SECTION SERVICES */}
      <section id="services" className={serviceStyles.services}>
        <div className={serviceStyles.container}>
          <h1 className={serviceStyles["sub-title"]}>
            Mes <span>Services</span>
          </h1>

          <div className={serviceStyles["services-list"]}>
            {/* Analyse de Données */}
            <div className={serviceStyles["service-card"]}>
              <span className={serviceStyles.number}>01</span>
              <div className={serviceStyles.icon}>📊</div>
              <h2>Analyse de Données</h2>
              <p>
                Transformation de données brutes en insights exploitables à l'aide d'outils d'analyse modernes
                tels que Power BI, Excel et Python pour aider les entreprises à prendre des décisions basées sur les données.
              </p>
              <a href="#contact" className={serviceStyles.read}>
                Demander un projet <span className={serviceStyles.arrow}>→</span>
              </a>
            </div>

            {/* Data Science & IA */}
            <div className={serviceStyles["service-card"]}>
              <span className={serviceStyles.number}>02</span>
              <div className={serviceStyles.icon}>🤖</div>
              <h2>Data Science & IA</h2>
              <p>
                Conception de systèmes intelligents utilisant des modèles de Machine Learning et de
                Deep Learning pour analyser des données complexes et construire des solutions
                prédictives pour des problèmes concrets.
              </p>
              <a href="#contact" className={serviceStyles.read}>
                Démarrer un projet IA <span className={serviceStyles.arrow}>→</span>
              </a>
            </div>

            {/* Développement Full-Stack */}
            <div className={serviceStyles["service-card"]}>
              <span className={serviceStyles.number}>03</span>
              <div className={serviceStyles.icon}>💻</div>
              <h2>Développement Full-Stack</h2>
              <p>
                Création d'applications web modernes, évolutives et responsives
                utilisant Angular, Node.js et les frameworks JavaScript modernes
                avec une forte attention portée à la performance et à l'expérience utilisateur.
              </p>
              <a href="#contact" className={serviceStyles.read}>
                Démarrer un projet <span className={serviceStyles.arrow}>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION COMPÉTENCES */}
      <section id="skills" className={skillStyles.skillsSection}>
        <h2 className={skillStyles.skillsTitle}>
          Mes <span>Compétences</span>
        </h2>

        <div className={skillStyles.skillsContainer}>
          {/* LIGNE 1 : DATA SCIENCE */}
          <div className={skillStyles.skillGroupWrapper}>
            <h3 className={skillStyles.skillRowTitle}>
              Compétences en <span>Data Analyste & Scientist</span>
            </h3>
            <div className={skillStyles.marqueeRow}>
              <div className={`${skillStyles.marqueeTrack} ${skillStyles.moveRight}`}>
                {[...Array(2)].map((_, i) => (
                  <div className={skillStyles.marqueeGroup} key={i}>
                    <div className={skillStyles.skillItem}><FaPython /> Python</div>
                    <div className={skillStyles.skillItem}>📊 Power BI</div>
                    <div className={skillStyles.skillItem}>🗄️ MySQL</div>
                    <div className={skillStyles.skillItem}>🍃 MongoDB</div>
                    <div className={skillStyles.skillItem}>📊 Excel</div>
                    <div className={skillStyles.skillItem}>⚡ Power Query</div>
                    <div className={skillStyles.skillItem}><GiArtificialIntelligence /> Machine Learning</div>
                    <div className={skillStyles.skillItem}><GiArtificialIntelligence /> Deep Learning</div>
                    <div className={skillStyles.skillItem}><SiTensorflow /> PyTorch</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* LIGNE 2 : DÉVELOPPEMENT */}
          <div className={skillStyles.skillGroupWrapper}>
            <h3 className={skillStyles.skillRowTitle}>
              Compétences en <span>Développement Web & Mobile</span>
            </h3>
            <div className={skillStyles.marqueeRow}>
              <div className={`${skillStyles.marqueeTrack} ${skillStyles.moveLeft}`}>
                {[...Array(2)].map((_, i) => (
                  <div className={skillStyles.marqueeGroup} key={i}>
                    <div className={skillStyles.skillItem}><FaNodeJs /> Node.js</div>
                    <div className={skillStyles.skillItem}><FaAngular /> Angular</div>
                    <div className={skillStyles.skillItem}><SiNextdotjs /> Next.js</div>
                    <div className={skillStyles.skillItem}><SiFlutter /> Flutter</div>
                    <div className={skillStyles.skillItem}><FaHtml5 /> HTML</div>
                    <div className={skillStyles.skillItem}><FaCss3Alt /> CSS</div>
                    <div className={skillStyles.skillItem}><MdDesignServices /> Design UI/UX</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION PROJETS */}
      <section id="projects" className={projectStyles.projectsSection}>
        <h2 className={projectStyles.projectsTitle}>Mes Projets</h2>

        {/* PROJETS DATA */}
        <div className={projectStyles.projectCategory}>
          <h3>📊 Projets d'Analyse de Données & Data Science</h3>

          <div className={projectStyles.projectsGrid}>
            <div className={projectStyles.projectCard}>
              <a href="/images/interfaceNLP.png" target="_blank" rel="noopener noreferrer">
                <img
                  src="/images/interfaceNLP.png"
                  alt="Projet NLP - Analyse de sentiments des avis de films"
                  style={{ cursor: "pointer" }}
                />
              </a>

              <h4>Analyse de Sentiments - NLP</h4>

              <p>
                Développement d’un modèle de <strong>classification de sentiments</strong>{" "}
                appliqué à des avis de films afin d’identifier automatiquement les
                opinions <strong>positives ou négatives</strong>. Le projet comprend le{" "}
                <strong>nettoyage et le prétraitement des textes</strong>, la suppression
                des stopwords, l’exploration des données avec des{" "}
                <strong>WordClouds</strong>, ainsi que la représentation des textes avec{" "}
                <strong>TF-IDF</strong>. Plusieurs modèles de Machine Learning ont été
                entraînés et comparés : <strong>Naive Bayes, Régression Logistique et
                SVM linéaire</strong>. Les performances sont évaluées avec
                l’accuracy, le precision, le recall, le F1-score et la matrice de
                confusion. Une fonction de prédiction permet également d’analyser de
                nouveaux avis avec un score de confiance.
              </p>

              <div className={projectStyles.techStack}>
                Python • NLP • Scikit-learn • NLTK • TF-IDF • Machine Learning • Streamlit
              </div>

              <div className={projectStyles.projectButtons}>
                <a href="TON_LIEN_GITHUB" target="_blank" rel="noopener noreferrer">
                  <FaGithub className={projectStyles.icon} />
                  GitHub
                </a>
              </div>
            </div>

            <div className={projectStyles.projectCard}>
              <a href="/images/Ecommerce.png" target="_blank" rel="noopener noreferrer">
                <img
                  src="/images/e-commerce.png"
                  alt="Dashboard Power BI - Analyse de la performance e-commerce"
                  style={{ cursor: "pointer" }}
                />
              </a>

              <h4>Analyse de la Performance E-commerce</h4>

              <p>
                Analyse d’un dataset e-commerce de <strong>42 047 lignes et 25 variables</strong>{" "}
                pour évaluer la performance commerciale, la rentabilité et la logistique.
                Le projet comprend une <strong>Vue générale de la performance commerciale</strong>{" "}
                (CA, ventes et performances par région) ainsi qu’une{" "}
                <strong>Analyse de la performance logistique et de la rentabilité</strong>{" "}
                (délais de livraison, types d’expédition, remises, profit, marge et
                rentabilité par produit et segment client).
                Préparation et transformation des données avec <strong>Power Query</strong>,
                création de <strong>KPI et mesures DAX</strong> et réalisation de visualisations
                interactives pour faciliter la prise de décision.
              </p>

              <div className={projectStyles.techStack}>
                Power BI • DAX • Power Query • Data Analysis
              </div>

              <div className={projectStyles.projectButtons}>
                <a href="https://github.com/A-Thecle/Analyse-e-commerce">
                  <FaGithub className={projectStyles.icon} />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <div className={projectStyles.seeAll}>
            <a href="/projects/data">Voir tous les projets Data →</a>
          </div>
        </div>

        {/* PROJETS WEB & MOBILE */}
        <div className={projectStyles.projectCategory}>
          <h3>🤖 Développement IA & Data</h3>

          <div className={projectStyles.projectsGrid}>
          
<div className={projectStyles.projectCard}>
  <a href="/images/supply_chain.png" target="_blank" rel="noopener noreferrer">
    <img
      src="/images/supply_chain.png"
      alt="Projet Optimisation de la chaîne d'approvisionnement"
      style={{ cursor: "pointer" }}
    />
  </a>

  <h4>Optimisation de la Chaîne d'Approvisionnement et de la Logistique</h4>

  <p>
    Développement d'une solution intelligente d'analyse et d'optimisation
    de la chaîne d'approvisionnement basée sur le Big Data et le Machine
    Learning. Le projet vise à améliorer la gestion logistique grâce à
    la prévision de la demande, la prédiction des retards de livraison,
    la recommandation des moyens de transport et le suivi des indicateurs
    clés de performance (KPI) à travers un tableau de bord interactif.
  </p>

  <div className={projectStyles.techStack}>
    Python • Pandas • NumPy • Scikit-learn • Machine Learning • SQL • JS
  </div>

  <div className={projectStyles.projectButtons}>
                <a href="https://github.com/A-Thecle/supplyChain" target="_blank" rel="noopener noreferrer">
                  <FaGithub className={projectStyles.icon} />GitHub
                </a>
                <a href="https://drive.google.com/file/d/1f6mJAOMlnuB_Ao_N7CFV0IXXdgN3Zxbr/view?usp=sharing">
                  <FaYoutube className={projectStyles.icon} />Démo en direct
                </a>
              </div>
</div>


           
<div className={projectStyles.projectCard}>
  <a href="/images/pipeline ETL.png" target="_blank" rel="noopener noreferrer">
    <img
      src="/images/pipeline ETL.png"
      alt="Projet DataFlow - Pipeline ETL"
      style={{ cursor: "pointer" }}
    />
  </a>

  <h4>DataFlow – Pipeline ETL pour l'Intégration et la Centralisation des Données</h4>

  <p>
    Conception et mise en œuvre de DataFlow, une solution de traitement
    et d'intégration des données permettant d'automatiser leur extraction,
    leur transformation et leur chargement (ETL). Le projet vise à
    centraliser des données provenant de différentes sources, à améliorer
    leur qualité et leur cohérence, puis à les organiser dans une base
    de données centralisée afin de faciliter leur exploitation et leur
    analyse.
  </p>

  <div className={projectStyles.techStack}>
    Python • SQL • PostgreSQL • Pandas • ETL • Data Engineering • HTML • JS
  </div>

   <div className={projectStyles.projectButtons}>
                <a href="https://github.com/A-Thecle/pipeline-etl-project" target="_blank" rel="noopener noreferrer">
                  <FaGithub className={projectStyles.icon} />GitHub
                </a>
                <a href="https://drive.google.com/file/d/12kDoHBiIk8vnR8hBnvLKXhf6fuw2vW7f/view?usp=drivesdk">
                  <FaYoutube className={projectStyles.icon} />Démo en direct
                </a>
              </div>
</div>

          </div>

          <div className={projectStyles.seeAll}>
            <a href="/projects">Voir tous les projets Web →</a>
          </div>
        </div>
      </section>

      {/* SECTION CONTACT */}
      <section id="contact" className={contactStyles.contact}>
        {/* PARTIE GAUCHE */}
        <div className={contactStyles.contactText}>
          <h2>
            Contactez <span>Moi</span>
          </h2>

          <h4>Construisons Ensemble Quelque Chose de Grand</h4>

          <p>
            Vous avez une idée de projet, une collaboration ou une opportunité ?
            Je serais ravie d'échanger avec vous. N'hésitez pas à me contacter
            et créons ensemble quelque chose d'impactant.
          </p>

          <div className={contactStyles.contactInfo}>
            <div className={contactStyles.infoItem}>
              <span>📧</span>
              <a href="mailto:nathathecle@gmail.com">nathathecle@gmail.com</a>
            </div>

            <div className={contactStyles.infoItem}>
              <span>📱</span>
              <span>+261 38 46 875 35</span>
            </div>

            <div className={contactStyles.socialLinks}>
              <a
                href="https://www.linkedin.com/in/thècle-nathalie-916244433"
                target="_blank"
                rel="noopener noreferrer"
                className={contactStyles.socialItem}
              >
                <FaLinkedin />
                <span>Thècle Nathalie RAMANAMPAMONJY</span>
              </a>

              <a
                href="https://github.com/A-Thecle"
                target="_blank"
                rel="noopener noreferrer"
                className={contactStyles.socialItem}
              >
                <FaGithub />
                <span>A-Thecle</span>
              </a>

              <a
                href="https://www.facebook.com/thecle.nathalie.3/?locale=fr_FR"
                target="_blank"
                rel="noopener noreferrer"
                className={contactStyles.socialItem}
              >
                <FaFacebook />
                <span>Thècle Nathalie</span>
              </a>
            </div>
          </div>
        </div>

        {/* PARTIE DROITE - FORMULAIRE */}
        <ContactForm />
      </section>
    </div>
  );
}