"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Play,
  Pause,
  Heart,
  Share2,
  Calendar,
  MapPin,
  User,
  Clock,
  Headphones,
  Video,
  FileText,
  Filter,
} from "lucide-react"
import { mockSermons, type Sermon } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function SermonsPage() {
  const [sermons, setSermons] = useState<Sermon[]>(mockSermons)
  const [filteredSermons, setFilteredSermons] = useState<Sermon[]>(mockSermons)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedImam, setSelectedImam] = useState<string>("all")
  const [selectedMosque, setSelectedMosque] = useState<string>("all")
  const [selectedDate, setSelectedDate] = useState<string>("all")
  const [favorites, setFavorites] = useState<string[]>([])
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null)
  const { user } = useAuth()
  const { toast } = useToast()

  // Filter sermons
  useEffect(() => {
    let filtered = sermons

    if (searchQuery) {
      filtered = filtered.filter(
        (sermon) =>
          sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sermon.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sermon.imam.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sermon.mosque.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((sermon) => sermon.category === selectedCategory)
    }

    if (selectedImam !== "all") {
      filtered = filtered.filter((sermon) => sermon.imam === selectedImam)
    }

    if (selectedMosque !== "all") {
      filtered = filtered.filter((sermon) => sermon.mosque === selectedMosque)
    }

    if (selectedDate !== "all") {
      const now = new Date()
      const filterDate = new Date(now)

      switch (selectedDate) {
        case "week":
          filterDate.setDate(now.getDate() - 7)
          break
        case "month":
          filterDate.setMonth(now.getMonth() - 1)
          break
        case "year":
          filterDate.setFullYear(now.getFullYear() - 1)
          break
      }

      if (selectedDate !== "all") {
        filtered = filtered.filter((sermon) => new Date(sermon.date) >= filterDate)
      }
    }

    setFilteredSermons(filtered)
  }, [searchQuery, selectedCategory, selectedImam, selectedMosque, selectedDate, sermons])

  const categories = Array.from(new Set(sermons.map((sermon) => sermon.category)))
  const imams = Array.from(new Set(sermons.map((sermon) => sermon.imam)))
  const mosques = Array.from(new Set(sermons.map((sermon) => sermon.mosque)))

  const toggleFavorite = (sermonId: string) => {
    if (!user) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour ajouter des favoris.",
        variant: "destructive",
      })
      return
    }

    setFavorites((prev) => {
      const newFavorites = prev.includes(sermonId) ? prev.filter((id) => id !== sermonId) : [...prev, sermonId]

      toast({
        title: prev.includes(sermonId) ? "Retiré des favoris" : "Ajouté aux favoris",
        description: prev.includes(sermonId)
          ? "Le sermon a été retiré de vos favoris."
          : "Le sermon a été ajouté à vos favoris.",
      })

      return newFavorites
    })
  }

  const handlePlay = (sermonId: string) => {
    if (currentlyPlaying === sermonId) {
      setCurrentlyPlaying(null)
      toast({
        title: "Lecture arrêtée",
        description: "La lecture du sermon a été arrêtée.",
      })
    } else {
      setCurrentlyPlaying(sermonId)
      toast({
        title: "Lecture en cours",
        description: "Le sermon est en cours de lecture.",
      })
    }
  }

  const handleDownload = (sermon: Sermon, type: "audio" | "pdf") => {
    toast({
      title: "Téléchargement démarré",
      description: `Le téléchargement du ${type === "audio" ? "fichier audio" : "PDF"} "${sermon.title}" a commencé.`,
    })
  }

  const handleShare = (sermon: Sermon) => {
    if (navigator.share) {
      navigator.share({
        title: sermon.title,
        text: sermon.description,
        url: `/sermons/${sermon.id}`,
      })
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/sermons/${sermon.id}`)
      toast({
        title: "Lien copié",
        description: "Le lien du sermon a été copié dans le presse-papiers.",
      })
    }
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setSelectedImam("all")
    setSelectedMosque("all")
    setSelectedDate("all")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Bibliothèque de Sermons</h1>
          <p className="text-muted-foreground">Découvrez une collection de sermons inspirants de nos imams</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un sermon, imam, mosquée..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les catégories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedImam} onValueChange={setSelectedImam}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Imam" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les imams</SelectItem>
                  {imams.map((imam) => (
                    <SelectItem key={imam} value={imam}>
                      {imam}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedMosque} onValueChange={setSelectedMosque}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Mosquée" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les mosquées</SelectItem>
                  {mosques.map((mosque) => (
                    <SelectItem key={mosque} value={mosque}>
                      {mosque}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedDate} onValueChange={setSelectedDate}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Période" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les périodes</SelectItem>
                  <SelectItem value="week">Cette semaine</SelectItem>
                  <SelectItem value="month">Ce mois</SelectItem>
                  <SelectItem value="year">Cette année</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" onClick={clearFilters}>
                <Filter className="h-4 w-4 mr-2" />
                Effacer
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="py-0 flex items-center justify-center">
            <CardContent className="p-4 text-center flex flex-col items-center">
              <div className="text-2xl font-bold text-primary">{filteredSermons.length}</div>
              <div className="text-sm text-muted-foreground">Sermons trouvés</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{categories.length}</div>
              <div className="text-sm text-muted-foreground">Catégories</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{imams.length}</div>
              <div className="text-sm text-muted-foreground">Imams</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{favorites.length}</div>
              <div className="text-sm text-muted-foreground">Favoris</div>
            </CardContent>
          </Card>
        </div>

        {/* Sermons List */}
        <Tabs defaultValue="grid" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="grid">Vue Grille</TabsTrigger>
            <TabsTrigger value="list">Vue Liste</TabsTrigger>
          </TabsList>

          <TabsContent value="grid" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSermons.map((sermon) => (
                <Card key={sermon.id} className="overflow-hidden hover:shadow-lg transition-shadow py-0 pb-6">
                  <div className="aspect-video bg-muted relative">
                    <img
                      src={sermon.image || "/placeholder.svg?height=200&width=300&query=Islamic sermon"}
                      alt={sermon.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-primary-foreground">{sermon.category}</Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFavorite(sermon.id)}
                        className={`h-8 w-8 p-0 bg-black/20 hover:bg-black/40 ${
                          favorites.includes(sermon.id) ? "text-red-500" : "text-white"
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${favorites.includes(sermon.id) ? "fill-current" : ""}`} />
                      </Button>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <Badge variant="secondary" className="bg-black/60 text-white">
                        <Clock className="h-3 w-3 mr-1" />
                        {sermon.duration}
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-2">{sermon.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{sermon.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{sermon.imam}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{sermon.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{sermon.mosque}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-xs">
                      {sermon.content.text && (
                        <Badge variant="outline" className="text-xs">
                          <FileText className="h-3 w-3 mr-1" />
                          Texte
                        </Badge>
                      )}
                      {sermon.content.audioUrl && (
                        <Badge variant="outline" className="text-xs">
                          <Headphones className="h-3 w-3 mr-1" />
                          Audio
                        </Badge>
                      )}
                      {sermon.content.videoUrl && (
                        <Badge variant="outline" className="text-xs">
                          <Video className="h-3 w-3 mr-1" />
                          Vidéo
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex space-x-1">
                        {sermon.content.audioUrl && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handlePlay(sermon.id)}
                            className="bg-transparent"
                          >
                            {currentlyPlaying === sermon.id ? (
                              <Pause className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleShare(sermon)}
                          className="bg-transparent"
                        >
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <Button size="sm" asChild>
                        <Link href={`/sermons/${sermon.id}`}>Voir détails</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="list" className="space-y-4">
            {filteredSermons.map((sermon) => (
              <Card key={sermon.id} className="overflow-hidden py-0">
                <div className="md:flex">
                  <div className="md:w-1/4">
                    <img
                      src={sermon.image || "/placeholder.svg?height=150&width=200&query=Islamic sermon"}
                      alt={sermon.title}
                      className="w-full h-32 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/4 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge className="bg-primary text-primary-foreground">{sermon.category}</Badge>
                          <Badge variant="secondary">
                            <Clock className="h-3 w-3 mr-1" />
                            {sermon.duration}
                          </Badge>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{sermon.title}</h3>
                        <p className="text-muted-foreground mb-3 line-clamp-2">{sermon.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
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
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFavorite(sermon.id)}
                        className={favorites.includes(sermon.id) ? "text-red-500" : ""}
                      >
                        <Heart className={`h-4 w-4 ${favorites.includes(sermon.id) ? "fill-current" : ""}`} />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs">
                        {sermon.content.text && (
                          <Badge variant="outline" className="text-xs">
                            <FileText className="h-3 w-3 mr-1" />
                            Texte
                          </Badge>
                        )}
                        {sermon.content.audioUrl && (
                          <Badge variant="outline" className="text-xs">
                            <Headphones className="h-3 w-3 mr-1" />
                            Audio
                          </Badge>
                        )}
                        {sermon.content.videoUrl && (
                          <Badge variant="outline" className="text-xs">
                            <Video className="h-3 w-3 mr-1" />
                            Vidéo
                          </Badge>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        {sermon.content.audioUrl && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handlePlay(sermon.id)}
                            className="bg-transparent"
                          >
                            {currentlyPlaying === sermon.id ? (
                              <>
                                <Pause className="h-4 w-4 mr-2" />
                                Pause
                              </>
                            ) : (
                              <>
                                <Play className="h-4 w-4 mr-2" />
                                Écouter
                              </>
                            )}
                          </Button>
                        )}
                        <Button size="sm" asChild>
                          <Link href={`/sermons/${sermon.id}`}>Voir détails</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {filteredSermons.length === 0 && (
          <div className="text-center py-12">
            <Headphones className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Aucun sermon trouvé</h3>
            <p className="text-muted-foreground mb-4">Essayez de modifier vos critères de recherche.</p>
            <Button onClick={clearFilters}>Effacer les filtres</Button>
          </div>
        )}
      </div>
    </div>
  )
}
