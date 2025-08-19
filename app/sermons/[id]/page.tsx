"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import {
  Play,
  Pause,
  Download,
  Heart,
  Share2,
  Calendar,
  MapPin,
  User,
  Clock,
  Headphones,
  Video,
  FileText,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
} from "lucide-react"
import { mockSermons, type Sermon } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function SermonDetailPage() {
  const params = useParams()
  const sermonId = params.id as string
  const [sermon, setSermon] = useState<Sermon | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(300) // 5 minutes default
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTab, setCurrentTab] = useState("overview")
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    const foundSermon = mockSermons.find((s) => s.id === sermonId)
    setSermon(foundSermon || null)
  }, [sermonId])

  // Simulate audio/video progress
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false)
            return duration
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, duration])

  const toggleFavorite = () => {
    if (!user) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour ajouter des favoris.",
        variant: "destructive",
      })
      return
    }

    setIsFavorite(!isFavorite)
    toast({
      title: isFavorite ? "Retiré des favoris" : "Ajouté aux favoris",
      description: isFavorite ? "Le sermon a été retiré de vos favoris." : "Le sermon a été ajouté à vos favoris.",
    })
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
    toast({
      title: isPlaying ? "Lecture en pause" : "Lecture en cours",
      description: isPlaying ? "Le sermon a été mis en pause." : "Le sermon est en cours de lecture.",
    })
  }

  const handleDownload = (type: "audio" | "pdf" | "video") => {
    toast({
      title: "Téléchargement démarré",
      description: `Le téléchargement du ${
        type === "audio" ? "fichier audio" : type === "pdf" ? "PDF" : "fichier vidéo"
      } a commencé.`,
    })
  }

  const handleShare = () => {
    if (!sermon) return

    if (navigator.share) {
      navigator.share({
        title: sermon.title,
        text: sermon.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast({
        title: "Lien copié",
        description: "Le lien du sermon a été copié dans le presse-papiers.",
      })
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleSeek = (newTime: number) => {
    setCurrentTime(newTime)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  if (!sermon) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Sermon non trouvé</h1>
            <Button asChild>
              <Link href="/sermons">Retour aux sermons</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
          <Link href="/sermons" className="hover:text-primary">
            Sermons
          </Link>
          <span>/</span>
          <span>{sermon.title}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-primary text-primary-foreground">{sermon.category}</Badge>
                <Badge variant="secondary">
                  <Clock className="h-3 w-3 mr-1" />
                  {sermon.duration}
                </Badge>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-4">{sermon.title}</h1>
              <p className="text-lg text-muted-foreground mb-6">{sermon.description}</p>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{sermon.imam}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{sermon.mosque}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{sermon.date}</span>
                </div>
              </div>
            </div>

            {/* Media Player */}
            {(sermon.content.audioUrl || sermon.content.videoUrl) && (
              <Card className="my-3">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    {sermon.content.videoUrl ? (
                      <Video className="h-5 w-5 text-primary" />
                    ) : (
                      <Headphones className="h-5 w-5 text-primary" />
                    )}
                    <span>Lecteur {sermon.content.videoUrl ? "Vidéo" : "Audio"}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {sermon.content.videoUrl ? (
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                      <div className="text-center">
                        <div className="text-6xl mb-4">🎥</div>
                        <p className="text-muted-foreground mb-4">Lecteur vidéo simulé</p>
                        <p className="text-sm text-muted-foreground">{sermon.title}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg flex items-center justify-center mb-4">
                      <div className="text-center">
                        <div className="text-6xl mb-4">🎧</div>
                        <p className="text-muted-foreground mb-4">Lecteur audio simulé</p>
                        <p className="text-sm text-muted-foreground">{sermon.title}</p>
                      </div>
                    </div>
                  )}

                  {/* Player Controls */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-mono">{formatTime(currentTime)}</span>
                      <div className="flex-1">
                        <Progress
                          value={(currentTime / duration) * 100}
                          className="cursor-pointer"
                          onClick={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect()
                            const x = e.clientX - rect.left
                            const percentage = x / rect.width
                            handleSeek(Math.floor(percentage * duration))
                          }}
                        />
                      </div>
                      <span className="text-sm font-mono">{formatTime(duration)}</span>
                    </div>

                    <div className="flex items-center justify-center gap-4">
                      <Button variant="outline" size="sm" onClick={() => handleSeek(Math.max(0, currentTime - 10))}>
                        <SkipBack className="h-4 w-4" />
                      </Button>
                      <Button size="lg" onClick={togglePlayPause}>
                        {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSeek(Math.min(duration, currentTime + 10))}
                      >
                        <SkipForward className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-center mt-3">
                      {/* <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" onClick={toggleMute}>
                          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                        </Button>
                        <div className="w-20">
                          <Progress value={isMuted ? 0 : volume} />
                        </div>
                      </div> */}
                      <div className="flex space-x-2 gap-2 items-center justify-center">
                        <Button variant="outline" size="sm" onClick={handleShare}>
                          <Share2 className="h-4 w-4 mr-2" />
                          Partager
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownload(sermon.content.videoUrl ? "video" : "audio")}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Télécharger
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Content Tabs */}
            <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger className={currentTab === "overview" ? "bg-primary text-black" : ""} value="overview">Aperçu</TabsTrigger>
                <TabsTrigger className={currentTab === "transcript" ? "bg-primary text-black" : ""} value="transcript">Transcription</TabsTrigger>
                <TabsTrigger className={currentTab === "related" ? "bg-primary text-black" : ""} value="related">Sermons liés</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>À propos de ce sermon</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{sermon.description}</p>
                    <p className="text-muted-foreground">
                      Ce sermon a été prononcé par {sermon.imam} à la {sermon.mosque} le {sermon.date}. Il aborde des
                      thèmes importants de {sermon.category.toLowerCase()} et offre des enseignements précieux pour la
                      communauté musulmane.
                    </p>
                  </CardContent>
                </Card>

                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle>Thèmes abordés</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Foi</Badge>
                      <Badge variant="secondary">Patience</Badge>
                      <Badge variant="secondary">Communauté</Badge>
                      <Badge variant="secondary">Spiritualité</Badge>
                      <Badge variant="secondary">Guidance</Badge>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="transcript" className="space-y-6">
                {sermon.content.text ? (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <FileText className="h-5 w-5 text-primary" />
                        <span>Transcription du Sermon</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="prose max-w-none">
                        <p className="text-muted-foreground leading-relaxed mb-4">{sermon.content.text}</p>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                          Mes frères et sœurs en Islam, nous nous rassemblons aujourd'hui pour réfléchir sur
                          l'importance de la patience dans nos vies. La patience, ou "Sabr" en arabe, est l'une des
                          vertus les plus importantes que nous devons cultiver en tant que musulmans.
                        </p>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                          Allah (SWT) nous dit dans le Saint Coran : "Et donnez la bonne nouvelle aux patients, qui
                          disent, quand un malheur les atteint : 'Certes nous sommes à Allah, et c'est à Lui que nous
                          retournerons.'" (Sourate Al-Baqarah, versets 155-156)
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          La patience n'est pas simplement l'attente passive, mais plutôt une force active qui nous aide
                          à surmonter les difficultés avec foi et détermination. C'est un bouclier contre le désespoir
                          et une source de force spirituelle.
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t">
                        <Button onClick={() => handleDownload("pdf")} variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Télécharger la transcription PDF
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="text-center py-12">
                      <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Transcription non disponible</h3>
                      <p className="text-muted-foreground">
                        La transcription de ce sermon n'est pas encore disponible.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="related" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {mockSermons
                    .filter((s) => s.id !== sermon.id && (s.imam === sermon.imam || s.category === sermon.category))
                    .slice(0, 4)
                    .map((relatedSermon) => (
                      <Card key={relatedSermon.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start space-x-3">
                            <img
                              src={relatedSermon.image || "/placeholder.svg?height=60&width=80"}
                              alt={relatedSermon.title}
                              className="w-16 h-12 rounded object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-sm line-clamp-2 mb-1">{relatedSermon.title}</h4>
                              <p className="text-xs text-muted-foreground mb-2">{relatedSermon.imam}</p>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className="text-xs">
                                  {relatedSermon.category}
                                </Badge>
                                <span className="text-xs text-muted-foreground">{relatedSermon.duration}</span>
                              </div>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" className="w-full mt-3 bg-transparent" asChild>
                            <Link href={`/sermons/${relatedSermon.id}`}>Écouter</Link>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {/* Actions */}
            <Card>
              <CardContent className="p-6">
                <div className="grid gap-2">
                  <Button
                    variant="outline"
                    onClick={toggleFavorite}
                    className={`w-full justify-start bg-transparent ${isFavorite ? "text-red-500 border-red-500" : ""}`}
                  >
                    <Heart className={`h-4 w-4 mr-2 ${isFavorite ? "fill-current" : ""}`} />
                    {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                  </Button>
                  <Button variant="outline" onClick={handleShare} className="w-full justify-start bg-transparent">
                    <Share2 className="h-4 w-4 mr-2" />
                    Partager ce sermon
                  </Button>
                  {sermon.content.audioUrl && (
                    <Button
                      variant="outline"
                      onClick={() => handleDownload("audio")}
                      className="w-full justify-start bg-transparent"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Télécharger l'audio
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Sermon Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Imam</span>
                  <span className="text-sm font-medium">{sermon.imam}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Mosquée</span>
                  <span className="text-sm font-medium">{sermon.mosque}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Date</span>
                  <span className="text-sm font-medium">{sermon.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Durée</span>
                  <span className="text-sm font-medium">{sermon.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Catégorie</span>
                  <Badge variant="secondary">{sermon.category}</Badge>
                </div>
                <Separator />
                <div className="space-y-2">
                  <p className="text-sm font-medium">Contenu disponible:</p>
                  <div className="space-y-1">
                    {sermon.content.text && (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        <span>Transcription</span>
                      </div>
                    )}
                    {sermon.content.audioUrl && (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Headphones className="h-4 w-4" />
                        <span>Audio</span>
                      </div>
                    )}
                    {sermon.content.videoUrl && (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Video className="h-4 w-4" />
                        <span>Vidéo</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* More from Imam */}
            <Card>
              <CardHeader>
                <CardTitle>Plus de {sermon.imam}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockSermons
                  .filter((s) => s.id !== sermon.id && s.imam === sermon.imam)
                  .slice(0, 3)
                  .map((otherSermon) => (
                    <div
                      key={otherSermon.id}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted cursor-pointer"
                    >
                      <img
                        src={otherSermon.image || "/placeholder.svg?height=40&width=40"}
                        alt={otherSermon.title}
                        className="w-10 h-10 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{otherSermon.title}</p>
                        <p className="text-xs text-muted-foreground">{otherSermon.category}</p>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/sermons/${otherSermon.id}`}>Voir</Link>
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
