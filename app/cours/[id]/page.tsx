"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  BookOpen,
  Clock,
  Users,
  Play,
  Pause,
  FileText,
  Headphones,
  Video,
  Download,
  CheckCircle,
  User,
} from "lucide-react"
import { mockCourses, type Course } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function CourseDetailPage() {
  const params = useParams()
  const courseId = params.id as string
  const [course, setCourse] = useState<Course | null>(null)
  const [isEnrolled, setIsEnrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentTab, setCurrentTab] = useState("overview")
  const [isPlaying, setIsPlaying] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    const foundCourse = mockCourses.find((c) => c.id === courseId)
    setCourse(foundCourse || null)
    // Simulate enrollment check
    setIsEnrolled(!!user)
    // Simulate progress
    setProgress(user ? Math.floor(Math.random() * 100) : 0)
  }, [courseId, user])

  const handleEnroll = () => {
    if (!user) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour vous inscrire à un cours.",
        variant: "destructive",
      })
      return
    }

    setIsEnrolled(true)
    toast({
      title: "Inscription réussie",
      description: "Vous êtes maintenant inscrit à ce cours !",
    })
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    toast({
      title: isPlaying ? "Lecture en pause" : "Lecture en cours",
      description: isPlaying
        ? "Le contenu audio/vidéo a été mis en pause."
        : "Le contenu audio/vidéo est en cours de lecture.",
    })
  }

  const handleDownload = (type: string) => {
    toast({
      title: "Téléchargement démarré",
      description: `Le téléchargement du fichier ${type} a commencé.`,
    })
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Cours non trouvé</h1>
            <Button asChild>
              <Link href="/cours">Retour aux cours</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Débutant":
        return "bg-green-100 text-green-800"
      case "Intermédiaire":
        return "bg-yellow-100 text-yellow-800"
      case "Avancé":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Coran":
        return "📖"
      case "Fiqh":
        return "⚖️"
      case "Hadith":
        return "📜"
      case "Sira":
        return "🏛️"
      case "Tafsir":
        return "🔍"
      default:
        return "📚"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
          <Link href="/cours" className="hover:text-primary">
            Cours
          </Link>
          <span>/</span>
          <span>{course.title}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Header */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Badge className="bg-primary text-primary-foreground">
                  {getCategoryIcon(course.category)} {course.category}
                </Badge>
                <Badge className={getLevelColor(course.level)}>{course.level}</Badge>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-4">{course.title}</h1>
              <p className="text-lg text-muted-foreground mb-6">{course.description}</p>

              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{course.instructor}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{course.studentsCount} étudiants</span>
                </div>
              </div>
            </div>

            {/* Progress Bar (if enrolled) */}
            {isEnrolled && (
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Progression du cours</span>
                    <span className="text-sm text-muted-foreground">{progress}%</span>
                  </div>
                  <Progress value={progress} className="mb-4" />
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Vous avez terminé {Math.floor(progress / 20)} sections sur 5</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Course Content */}
            <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Aperçu</TabsTrigger>
                <TabsTrigger value="content">Contenu</TabsTrigger>
                <TabsTrigger value="reviews">Avis</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>À propos de ce cours</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{course.description}</p>
                    <p className="text-muted-foreground">
                      Ce cours vous permettra d'approfondir vos connaissances en {course.category.toLowerCase()} à
                      travers un contenu riche et interactif. Vous aurez accès à des ressources multimédias et pourrez
                      tester vos connaissances avec un quizz à la fin.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Ce que vous allez apprendre</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Les fondements de {course.category.toLowerCase()}</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Les applications pratiques dans la vie quotidienne</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Les références authentiques et leurs sources</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Une compréhension approfondie du sujet</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="content" className="space-y-6">
                {isEnrolled ? (
                  <div className="space-y-6">
                    {/* Video/Audio Player */}
                    {(course.content.videoUrl || course.content.audioUrl) && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            {course.content.videoUrl ? (
                              <Video className="h-5 w-5 text-primary" />
                            ) : (
                              <Headphones className="h-5 w-5 text-primary" />
                            )}
                            <span>Contenu {course.content.videoUrl ? "Vidéo" : "Audio"}</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                            <div className="text-center">
                              <div className="text-4xl mb-4">{course.content.videoUrl ? "🎥" : "🎧"}</div>
                              <p className="text-muted-foreground mb-4">
                                Lecteur {course.content.videoUrl ? "vidéo" : "audio"} simulé
                              </p>
                              <Button onClick={handlePlayPause}>
                                {isPlaying ? (
                                  <>
                                    <Pause className="h-4 w-4 mr-2" />
                                    Pause
                                  </>
                                ) : (
                                  <>
                                    <Play className="h-4 w-4 mr-2" />
                                    Lecture
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Text Content */}
                    {course.content.text && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <FileText className="h-5 w-5 text-primary" />
                            <span>Contenu Textuel</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="prose max-w-none">
                            <p className="text-muted-foreground leading-relaxed">{course.content.text}</p>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
                              ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                              ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                              nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
                              deserunt mollit anim id est laborum.
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Downloads */}
                    {course.content.pdfUrl && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Download className="h-5 w-5 text-primary" />
                            <span>Ressources Téléchargeables</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <Button
                              variant="outline"
                              className="w-full justify-start bg-transparent"
                              onClick={() => handleDownload("PDF")}
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Télécharger le support PDF
                            </Button>
                            {course.content.audioUrl && (
                              <Button
                                variant="outline"
                                className="w-full justify-start bg-transparent"
                                onClick={() => handleDownload("Audio")}
                              >
                                <Download className="h-4 w-4 mr-2" />
                                Télécharger l'audio
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Quiz Section */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Évaluation</CardTitle>
                        <CardDescription>
                          Testez vos connaissances avec un quizz de {course.quiz.questions.length} questions
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-center py-6">
                          <div className="text-4xl mb-4">📝</div>
                          <p className="text-muted-foreground mb-4">
                            Terminez le contenu du cours pour débloquer le quizz
                          </p>
                          <Button size="lg" asChild disabled={progress < 80}>
                            <Link href={`/cours/${course.id}/quizz`}>
                              <BookOpen className="h-4 w-4 mr-2" />
                              Passer le Quizz
                            </Link>
                          </Button>
                          {progress < 80 && (
                            <p className="text-xs text-muted-foreground mt-2">
                              Complétez au moins 80% du cours pour accéder au quizz
                            </p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <Card>
                    <CardContent className="text-center py-12">
                      <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Contenu réservé aux inscrits</h3>
                      <p className="text-muted-foreground mb-6">
                        Inscrivez-vous à ce cours pour accéder au contenu complet.
                      </p>
                      <Button onClick={handleEnroll}>S'inscrire au cours</Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Avis des étudiants</CardTitle>
                    <CardDescription>Ce que pensent les autres étudiants de ce cours</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[1, 2, 3].map((review) => (
                        <div key={review} className="border-b pb-4 last:border-b-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm">
                              A
                            </div>
                            <div>
                              <p className="font-medium text-sm">Étudiant {review}</p>
                              <div className="flex items-center space-x-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <span key={star} className="text-yellow-400 text-sm">
                                    ⭐
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Excellent cours ! L'instructeur explique très bien et le contenu est très riche. Je
                            recommande vivement.
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Enrollment Card */}
            <Card>
              <CardContent className="p-6">
                {isEnrolled ? (
                  <div className="text-center">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Vous êtes inscrit</h3>
                    <p className="text-sm text-muted-foreground mb-4">Continuez votre apprentissage</p>
                    <Button className="w-full" asChild>
                      <Link href={`/cours/${course.id}/quizz`}>
                        <BookOpen className="h-4 w-4 mr-2" />
                        Continuer le cours
                      </Link>
                    </Button>
                  </div>
                ) : (
                  <div className="text-center">
                    <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Rejoignez ce cours</h3>
                    <p className="text-sm text-muted-foreground mb-4">Accédez au contenu complet et passez le quizz</p>
                    <Button className="w-full" onClick={handleEnroll}>
                      S'inscrire gratuitement
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Course Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informations du cours</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Durée</span>
                  <span className="text-sm font-medium">{course.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Niveau</span>
                  <Badge className={getLevelColor(course.level)}>{course.level}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Étudiants</span>
                  <span className="text-sm font-medium">{course.studentsCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Questions</span>
                  <span className="text-sm font-medium">{course.quiz.questions.length}</span>
                </div>
                <Separator />
                <div className="space-y-2">
                  <p className="text-sm font-medium">Contenu disponible:</p>
                  <div className="space-y-1">
                    {course.content.text && (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        <span>Support textuel</span>
                      </div>
                    )}
                    {course.content.audioUrl && (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Headphones className="h-4 w-4" />
                        <span>Contenu audio</span>
                      </div>
                    )}
                    {course.content.videoUrl && (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Video className="h-4 w-4" />
                        <span>Contenu vidéo</span>
                      </div>
                    )}
                    {course.content.pdfUrl && (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Download className="h-4 w-4" />
                        <span>Ressources PDF</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Courses */}
            <Card>
              <CardHeader>
                <CardTitle>Cours similaires</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockCourses
                  .filter((c) => c.id !== course.id && c.category === course.category)
                  .slice(0, 2)
                  .map((relatedCourse) => (
                    <div
                      key={relatedCourse.id}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted cursor-pointer"
                    >
                      <img
                        src={relatedCourse.image || "/placeholder.svg?height=40&width=40"}
                        alt={relatedCourse.title}
                        className="w-10 h-10 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{relatedCourse.title}</p>
                        <p className="text-xs text-muted-foreground">{relatedCourse.instructor}</p>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/cours/${relatedCourse.id}`}>Voir</Link>
                      </Button>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
