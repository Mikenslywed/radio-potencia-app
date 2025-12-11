import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

type Language = 'es' | 'en' | 'fr';

export default function AboutScreen() {
  const [language, setLanguage] = useState<Language>('es');

  const content = {
    es: {
      title: 'RADIO TELE POTENCIA',
      subtitle: 'INTERNATIONAL',
      about: 'Acerca de Nosotros',
      aboutText: 'Radio Tele Potencia International es una estación de radio en línea basada en Santiago de los Caballeros que comparte el mensaje de los Tres Ángeles, destacando la fe cristiana. Se dedica a difundir el mensaje de los Tres Ángeles, elemento central de la fe adventista del séptimo día, mientras enfatiza también la persona de Jesucristo. Esta radio ofrece una variedad de programas religiosos, incluyendo enseñanzas bíblicas, predicaciones, mensajes inspiradores, música cristiana y emisiones espirituales.\n\nEl objetivo de Radio Tele Potencia International es difundir el mensaje de los Tres Ángeles, que incluye enseñanzas bíblicas sobre temas como el sábado, la salud, la profecía y la preparación espiritual, al tiempo que invita a conocer a Jesucristo y desarrollar una relación personal con él. Busca inspirar, edificar la fe y fomentar el crecimiento espiritual de sus oyentes, compartiendo las creencias adventistas del séptimo día de manera complementaria.',
      mission: 'Nuestra Misión',
      missionText: 'Nuestra misión, arraigada en la fe cristiana, es propagar la Palabra de Dios a través del mundo, utilizando el poder de los medios para edificar, inspirar y educar almas. Nos comprometemos a llevar un mensaje de amor, esperanza y salvación a todos, difundiendo una programación que promueva el crecimiento espiritual, la unidad y la comprensión entre los pueblos. Nuestro compromiso con la verdad, la integridad y la diversidad refleja nuestra dedicación a ser una fuente de transformación positiva en la vida de nuestros oyentes.',
      vision: 'Nuestra Visión',
      visionText: 'Nuestra visión es convertirnos en un faro mundial de la fe cristiana, reconocido por su calidad, alcance e impacto. Aspiramos a tocar los corazones y mentes de millones de personas en todo el mundo.',
      goals: 'Nuestros Objetivos',
      goal1: '• Ofrecer programación diversa, incluyendo enseñanzas bíblicas profundas, música inspiradora y programas educativos',
      goal2: '• Proporcionar apoyo espiritual y una plataforma para compartir testimonios de transformación',
      goal3: '• Colaborar con organizaciones cristianas y humanitarias para ampliar nuestro impacto social',
      goal4: '• Innovar constantemente usando las últimas tecnologías para alcanzar una audiencia cada vez mayor',
      goal5: '• Fomentar la interacción y el compromiso de los oyentes, creando espacios para el diálogo y la oración',
      goal6: '• Cultivar un ambiente interconfesional donde las diferentes denominaciones cristianas sean bienvenidas',
      footer: 'Gracias por ser parte de la familia Radio & TV Potencia International',
    },
    en: {
      title: 'RADIO TELE POTENCIA',
      subtitle: 'INTERNATIONAL',
      about: 'About Us',
      aboutText: 'Radio Tele Potencia International is an online radio station based in Santiago de los Caballeros that shares the Three Angels\' Message, highlighting Christian faith. It is dedicated to broadcasting the Three Angels\' Message, a central element of Seventh-day Adventist faith, while also emphasizing the person of Jesus Christ. This radio offers a variety of religious programs, including biblical teachings, preaching, inspiring messages, Christian music, and spiritual broadcasts.\n\nThe goal of Radio Tele Potencia International is to spread the Three Angels\' Message, which includes biblical teachings on topics such as the Sabbath, health, prophecy, and spiritual preparation, while inviting people to know Jesus Christ and develop a personal relationship with Him. It aims to inspire, build faith, and encourage the spiritual growth of its listeners, sharing Seventh-day Adventist beliefs in a complementary way.',
      mission: 'Our Mission',
      missionText: 'Our mission, rooted in Christian faith, is to spread the Word of God throughout the world, using the power of media to edify, inspire, and educate souls. We are committed to bringing a message of love, hope, and salvation to all, broadcasting programming that promotes spiritual growth, unity, and understanding among peoples. Our commitment to truth, integrity, and diversity reflects our dedication to being a source of positive transformation in the lives of our listeners.',
      vision: 'Our Vision',
      visionText: 'Our vision is to become a global beacon of Christian faith, recognized for its quality, reach, and impact. We aspire to touch the hearts and minds of millions of people around the world.',
      goals: 'Our Goals',
      goal1: '• Offer diverse programming, including deep biblical teachings, inspiring music, and educational programs',
      goal2: '• Provide spiritual support and a platform to share transformation testimonies',
      goal3: '• Collaborate with Christian and humanitarian organizations to extend our social impact',
      goal4: '• Constantly innovate using the latest technologies to reach an ever-growing audience',
      goal5: '• Encourage listener interaction and engagement, creating spaces for dialogue and prayer',
      goal6: '• Cultivate an interfaith environment where different Christian denominations are welcomed',
      footer: 'Thank you for being part of the Radio & TV Potencia International family',
    },
    fr: {
      title: 'RADIO TELE POTENCIA',
      subtitle: 'INTERNATIONAL',
      about: 'À Propos de Nous',
      aboutText: 'Radio Tele Potencia International est une station de radio en ligne basée à Santiago de los Caballeros qui partage le message des Trois Anges, en mettant en avant la foi chrétienne. Elle se consacre à diffuser le message des Trois Anges, qui est un élément central de la foi adventiste du septième jour, tout en mettant également l\'accent sur la personne de Jésus-Christ. Cette radio propose une variété de programmes religieux, y compris des enseignements bibliques, des prédications, des messages inspirants, de la musique chrétienne et des émissions spirituelles.\n\nL\'objectif de Radio Tele Potencia International est de diffuser le message des Trois Anges, qui comprend des enseignements bibliques sur des thèmes tels que le sabbat, la santé, la prophétie, et la préparation spirituelle, tout en invitant à connaître Jésus-Christ et à développer une relation personnelle avec lui. Elle vise à inspirer, à édifier la foi et à encourager la croissance spirituelle de ses auditeurs, tout en partageant les croyances adventistes du septième jour de manière complémentaire.',
      mission: 'Notre Mission',
      missionText: 'Notre mission, enracinée dans la foi chrétienne, est de propager la Parole de Dieu à travers le monde, en utilisant la puissance des médias pour édifier, inspirer et éduquer les âmes. Nous nous engageons à apporter un message d\'amour, d\'espoir et de salut à tous, en diffusant une programmation qui favorise la croissance spirituelle, l\'unité et la compréhension entre les peuples. Notre engagement envers la vérité, l\'intégrité et la diversité reflète notre dévouement à être une source de transformation positive dans la vie de nos auditeurs.',
      vision: 'Notre Vision',
      visionText: 'Notre vision est de devenir un phare mondial de la foi chrétienne, reconnu pour sa qualité, sa portée et son impact. Nous aspirons à toucher les cœurs et les esprits de millions de personnes à travers le monde.',
      goals: 'Nos Objectifs',
      goal1: '• Offrir une programmation diversifiée, comprenant des enseignements bibliques profonds, de la musique inspirante, et des émissions éducatives',
      goal2: '• Fournir un soutien spirituel et une plateforme pour partager des témoignages de transformation',
      goal3: '• Collaborer avec des organisations chrétiennes et humanitaires pour étendre notre impact social',
      goal4: '• Innover constamment en utilisant les dernières technologies pour atteindre un public toujours plus large',
      goal5: '• Encourager l\'interaction et l\'engagement des auditeurs, en créant des espaces pour le dialogue et la prière',
      goal6: '• Cultiver un environnement interconfessionnel où les différentes dénominations chrétiennes sont accueillies',
      footer: 'Merci de faire partie de la famille Radio & TV Potencia International',
    },
  };

  const t = content[language];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#111827', '#6366f1', '#111827']}
        style={styles.gradient}
      >
        <View style={styles.languageSelector}>
          <TouchableOpacity
            style={[styles.languageButton, language === 'es' && styles.languageButtonActive]}
            onPress={() => setLanguage('es')}
          >
            <Text style={[styles.languageText, language === 'es' && styles.languageTextActive]}>ES</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.languageButton, language === 'en' && styles.languageButtonActive]}
            onPress={() => setLanguage('en')}
          >
            <Text style={[styles.languageText, language === 'en' && styles.languageTextActive]}>EN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.languageButton, language === 'fr' && styles.languageButtonActive]}
            onPress={() => setLanguage('fr')}
          >
            <Text style={[styles.languageText, language === 'fr' && styles.languageTextActive]}>FR</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.logoSection}>
              <View style={styles.logoContainer}>
                <Text style={styles.logoText}>{t.title}</Text>
                <Text style={styles.logoSubtext}>{t.subtitle}</Text>
              </View>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="information-circle" size={24} color="#6366f1" />
                <Text style={styles.sectionTitle}>{t.about}</Text>
              </View>
              <Text style={styles.sectionText}>{t.aboutText}</Text>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="compass" size={24} color="#6366f1" />
                <Text style={styles.sectionTitle}>{t.mission}</Text>
              </View>
              <Text style={styles.sectionText}>{t.missionText}</Text>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="eye" size={24} color="#6366f1" />
                <Text style={styles.sectionTitle}>{t.vision}</Text>
              </View>
              <Text style={styles.sectionText}>{t.visionText}</Text>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="star" size={24} color="#6366f1" />
                <Text style={styles.sectionTitle}>{t.goals}</Text>
              </View>
              <View style={styles.valuesList}>
                <Text style={styles.valueItem}>{t.goal1}</Text>
                <Text style={styles.valueItem}>{t.goal2}</Text>
                <Text style={styles.valueItem}>{t.goal3}</Text>
                <Text style={styles.valueItem}>{t.goal4}</Text>
                <Text style={styles.valueItem}>{t.goal5}</Text>
                <Text style={styles.valueItem}>{t.goal6}</Text>
              </View>
            </View>

            <View style={styles.footerSection}>
              <Text style={styles.footerText}>{t.footer}</Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  gradient: {
    flex: 1,
  },
  languageSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 16,
    gap: 12,
  },
  languageButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  languageButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  languageText: {
    color: '#d1d5db',
    fontSize: 14,
    fontWeight: '600',
  },
  languageTextActive: {
    color: 'white',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    paddingVertical: 30,
    paddingHorizontal: 40,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logoText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logoSubtext: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  sectionText: {
    color: '#d1d5db',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'justify',
  },
  valuesList: {
    marginTop: 8,
  },
  valueItem: {
    color: '#d1d5db',
    fontSize: 15,
    lineHeight: 26,
    marginLeft: 8,
  },
  footerSection: {
    marginTop: 20,
    padding: 20,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  footerText: {
    color: '#6366f1',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});