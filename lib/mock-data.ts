// Mock data for the Islamic community application

export interface User {
  id: string
  name: string
  email: string
  role: "user" | "imam" | "admin" | "super_admin"
  avatar?: string
  joinedAt: string
  preferences: {
    prayerNotifications: boolean
    calculationMethod: string
    language: string
  }
  isActive: boolean
  lastLogin?: string
}

export interface Donation {
  id: string
  title: string
  description: string
  targetAmount: number
  currentAmount: number
  image: string
  category: string
  endDate: string
  donorsCount: number
}

export interface Mosque {
  id: string
  name: string
  address: string
  city: string
  latitude: number
  longitude: number
  imam: string
  phone: string
  services: string[]
  prayerTimes: {
    fajr: string
    dhuhr: string
    asr: string
    maghrib: string
    isha: string
  }
  image: string
  events: Event[]
}

export interface Course {
  id: string
  title: string
  description: string
  category: "Coran" | "Fiqh" | "Hadith" | "Sira" | "Tafsir"
  instructor: string
  duration: string
  level: "Débutant" | "Intermédiaire" | "Avancé"
  image: string
  content: {
    text?: string
    audioUrl?: string
    videoUrl?: string
    pdfUrl?: string
  }
  quiz: Quiz
  studentsCount: number
}

export interface Quiz {
  id: string
  courseId: string
  questions: Question[]
}

export interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface Sermon {
  id: string
  title: string
  imam: string
  mosque: string
  date: string
  duration: string
  category: string
  description: string
  content: {
    text?: string
    audioUrl?: string
    videoUrl?: string
  }
  image: string
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  type: "conference" | "cours" | "iftar" | "celebration"
}

export interface PrayerTimes {
  fajr: string
  sunrise: string
  dhuhr: string
  asr: string
  maghrib: string
  isha: string
  date: string
  location: string
}

// Mock data
export const mockUsers: User[] = [
  {
    id: "1",
    name: "Ahmed Ben Ali",
    email: "ahmed@example.com",
    role: "user",
    avatar: "/placeholder.svg?height=40&width=40",
    joinedAt: "2024-01-15",
    preferences: {
      prayerNotifications: true,
      calculationMethod: "Muslim World League",
      language: "fr",
    },
    isActive: true,
    lastLogin: "2024-03-16T10:30:00Z",
  },
  {
    id: "2",
    name: "Imam Mohammed Benali",
    email: "imam.benali@example.com",
    role: "imam",
    avatar: "/placeholder.svg?height=40&width=40",
    joinedAt: "2023-06-10",
    preferences: {
      prayerNotifications: true,
      calculationMethod: "Muslim World League",
      language: "fr",
    },
    isActive: true,
    lastLogin: "2024-03-16T08:15:00Z",
  },
  {
    id: "3",
    name: "Fatima Admin",
    email: "admin@example.com",
    role: "admin",
    avatar: "/placeholder.svg?height=40&width=40",
    joinedAt: "2023-03-20",
    preferences: {
      prayerNotifications: false,
      calculationMethod: "Muslim World League",
      language: "fr",
    },
    isActive: true,
    lastLogin: "2024-03-16T09:45:00Z",
  },
  {
    id: "4",
    name: "Omar Super Admin",
    email: "superadmin@example.com",
    role: "super_admin",
    avatar: "/placeholder.svg?height=40&width=40",
    joinedAt: "2023-01-01",
    preferences: {
      prayerNotifications: false,
      calculationMethod: "Muslim World League",
      language: "fr",
    },
    isActive: true,
    lastLogin: "2024-03-16T07:00:00Z",
  },
]

export const mockUser: User = mockUsers[0]

export const mockDonations: Donation[] = [
  {
    id: "1",
    title: "Construction Nouvelle Mosquée",
    description: "Aidez-nous à construire une nouvelle mosquée pour notre communauté grandissante.",
    targetAmount: 500000,
    currentAmount: 325000,
    image: "/placeholder.svg?height=200&width=300",
    category: "Infrastructure",
    endDate: "2024-12-31",
    donorsCount: 1250,
  },
  {
    id: "2",
    title: "Aide aux Familles Nécessiteuses",
    description: "Soutenez les familles musulmanes en difficulté avec des colis alimentaires.",
    targetAmount: 50000,
    currentAmount: 38500,
    image: "/placeholder.svg?height=200&width=300",
    category: "Aide Sociale",
    endDate: "2024-06-30",
    donorsCount: 420,
  },
  {
    id: "3",
    title: "École Coranique pour Enfants",
    description: "Financez l'éducation islamique des enfants de notre communauté.",
    targetAmount: 75000,
    currentAmount: 45000,
    image: "/placeholder.svg?height=200&width=300",
    category: "Éducation",
    endDate: "2024-09-15",
    donorsCount: 680,
  },
]

export const mockMosques: Mosque[] = [
  {
    id: "1",
    name: "Grande Mosquée de Paris",
    address: "2bis Place du Puits de l'Ermite",
    city: "Paris",
    latitude: 48.8426,
    longitude: 2.3554,
    imam: "Imam Mohammed Benali",
    phone: "+33 1 45 35 97 33",
    services: ["Prières quotidiennes", "Cours d'arabe", "Mariage", "Conseil spirituel"],
    prayerTimes: {
      fajr: "05:30",
      dhuhr: "13:15",
      asr: "16:45",
      maghrib: "19:20",
      isha: "21:00",
    },
    image: "/placeholder.svg?height=200&width=300",
    events: [
      {
        id: "1",
        title: "Conférence sur le Hadith",
        description: "Étude approfondie des hadiths authentiques",
        date: "2024-03-20",
        time: "20:00",
        location: "Salle principale",
        type: "conference",
      },
    ],
  },
  {
    id: "2",
    name: "Mosquée Al-Nour",
    address: "15 Rue de la Paix",
    city: "Lyon",
    latitude: 45.764,
    longitude: 4.8357,
    imam: "Imam Youssef Al-Maghribi",
    phone: "+33 4 78 28 35 42",
    services: ["Prières quotidiennes", "Cours de Coran", "Consultation familiale"],
    prayerTimes: {
      fajr: "05:35",
      dhuhr: "13:20",
      asr: "16:50",
      maghrib: "19:25",
      isha: "21:05",
    },
    image: "/placeholder.svg?height=200&width=300",
    events: [],
  },
]

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Introduction au Coran",
    description: "Découvrez les bases de la lecture et de la compréhension du Coran.",
    category: "Coran",
    instructor: "Cheikh Abdullah Rahman",
    duration: "8 semaines",
    level: "Débutant",
    image: "/placeholder.svg?height=200&width=300",
    content: {
      text: "Ce cours vous initiera aux fondements de la lecture coranique...",
      audioUrl: "/audio/coran-intro.mp3",
      videoUrl: "/video/coran-intro.mp4",
      pdfUrl: "/pdf/coran-intro.pdf",
    },
    quiz: {
      id: "1",
      courseId: "1",
      questions: [
        {
          id: "1",
          question: "Combien de sourates contient le Coran ?",
          options: ["114", "115", "113", "116"],
          correctAnswer: 0,
          explanation: "Le Coran contient 114 sourates (chapitres).",
        },
        {
          id: "2",
          question: "Quelle est la première sourate révélée ?",
          options: ["Al-Fatiha", "Al-Alaq", "Al-Baqara", "An-Nas"],
          correctAnswer: 1,
          explanation: "La sourate Al-Alaq (96) fut la première révélée au Prophète (paix soit sur lui).",
        },
      ],
    },
    studentsCount: 245,
  },
  {
    id: "2",
    title: "Fiqh des Ablutions",
    description: "Apprenez les règles détaillées des ablutions selon la jurisprudence islamique.",
    category: "Fiqh",
    instructor: "Imam Hassan Al-Fiqhi",
    duration: "4 semaines",
    level: "Intermédiaire",
    image: "/placeholder.svg?height=200&width=300",
    content: {
      text: "Les ablutions sont un pilier essentiel de la purification...",
      audioUrl: "/audio/fiqh-ablutions.mp3",
      pdfUrl: "/pdf/fiqh-ablutions.pdf",
    },
    quiz: {
      id: "2",
      courseId: "2",
      questions: [
        {
          id: "3",
          question: "Combien d'actes sont obligatoires dans les ablutions ?",
          options: ["3", "4", "5", "6"],
          correctAnswer: 1,
          explanation: "Il y a 4 actes obligatoires : laver le visage, les mains, essuyer la tête, laver les pieds.",
        },
      ],
    },
    studentsCount: 156,
  },
]

export const mockSermons: Sermon[] = [
  {
    id: "1",
    title: "La Patience dans l'Épreuve",
    imam: "Imam Mohammed Benali",
    mosque: "Grande Mosquée de Paris",
    date: "2024-03-15",
    duration: "25 min",
    category: "Spiritualité",
    description: "Un sermon sur l'importance de la patience face aux difficultés de la vie.",
    content: {
      text: "Mes frères et sœurs, la patience est une vertu fondamentale...",
      audioUrl: "/audio/sermon-patience.mp3",
      videoUrl: "/video/sermon-patience.mp4",
    },
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    id: "2",
    title: "Les Droits des Parents",
    imam: "Imam Youssef Al-Maghribi",
    mosque: "Mosquée Al-Nour",
    date: "2024-03-08",
    duration: "30 min",
    category: "Famille",
    description: "L'importance du respect et de l'obéissance envers les parents en Islam.",
    content: {
      text: "Allah a placé l'obéissance aux parents juste après Son adoration...",
      audioUrl: "/audio/sermon-parents.mp3",
    },
    image: "/placeholder.svg?height=200&width=300",
  },
]

export const mockPrayerTimes: PrayerTimes = {
  fajr: "05:32",
  sunrise: "07:15",
  dhuhr: "13:18",
  asr: "16:47",
  maghrib: "19:22",
  isha: "21:03",
  date: "2024-03-16",
  location: "Paris, France",
}

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Iftar Communautaire",
    description: "Rejoignez-nous pour un iftar partagé pendant le Ramadan",
    date: "2024-03-20",
    time: "19:30",
    location: "Grande Mosquée de Paris",
    type: "iftar",
  },
  {
    id: "2",
    title: "Célébration de l'Aïd",
    description: "Célébration de l'Aïd al-Fitr avec la communauté",
    date: "2024-04-10",
    time: "09:00",
    location: "Parc des Expositions",
    type: "celebration",
  },
]
