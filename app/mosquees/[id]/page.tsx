"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Phone, Clock, Heart, NavigationIcon, Calendar, User, Star } from "lucide-react"
import { mockMosques, type Mosque } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function MosqueDetailPage() {
  const params = useParams()
  const mosqueId = params.id as string
  const [mosque, setMosque] = useState<Mosque | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    const foundMosque = mockMosques.find((m) => m.id === mosqueId)
    setMosque(foundMosque || null)
  }, [mosqueId])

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
      description: isFavorite ? "La mosquée a été retirée de vos favoris." : "La mosquée a été ajoutée à vos favoris.",
    })
  }

  if (!mosque) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Mosquée non trouvée</h1>
            <Button asChild>
              <Link href="/mosquees">Retour aux mosquées</Link>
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
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
            <Link href="/mosquees" className="hover:text-primary">
              Mosquées
            </Link>
            <span>/</span>
            <span>{mosque.name}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{mosque.name}</h1>
              <div className="flex items-center text-muted-foreground mb-2">
                <MapPin className="h-4 w-4 mr-2" />
                <span>
                  {mosque.address}, {mosque.city}
                </span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <User className="h-4 w-4 mr-2" />
                <span>Imam: {mosque.imam}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                onClick={toggleFavorite}
                className={isFavorite ? "text-red-500 border-red-500" : ""}
              >
                <Heart className={`h-4 w-4 mr-2 ${isFavorite ? "fill-current" : ""}`} />
                {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
              </Button>
              <Button
                onClick={() =>
                  window.open(`https://maps.google.com/?q=${mosque.latitude},${mosque.longitude}`, "_blank")
                }
              >
                <NavigationIcon className="h-4 w-4 mr-2" />
                Itinéraire
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image */}
            <div className="aspect-video rounded-lg overflow-hidden">
              <img
                src={mosque.image || "/placeholder.svg?height=400&width=600"}
                alt={mosque.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Tabs */}
            <Tabs defaultValue="info" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="info">Informations</TabsTrigger>
                <TabsTrigger value="events">Événements</TabsTrigger>
                <TabsTrigger value="location">Localisation</TabsTrigger>
              </TabsList>

              <TabsContent value="info" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Services proposés</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {mosque.services.map((service, index) => (
                        <Badge key={index} variant="secondary">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Horaires de prière</CardTitle>
                    <CardDescription>Horaires quotidiens des cinq prières</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="font-semibold text-primary mb-1">Fajr</div>
                        <div className="text-2xl font-bold">{mosque.prayerTimes.fajr}</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="font-semibold text-primary mb-1">Dhuhr</div>
                        <div className="text-2xl font-bold">{mosque.prayerTimes.dhuhr}</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="font-semibold text-primary mb-1">Asr</div>
                        <div className="text-2xl font-bold">{mosque.prayerTimes.asr}</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="font-semibold text-primary mb-1">Maghrib</div>
                        <div className="text-2xl font-bold">{mosque.prayerTimes.maghrib}</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="font-semibold text-primary mb-1">Isha</div>
                        <div className="text-2xl font-bold">{mosque.prayerTimes.isha}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="events" className="space-y-6">
                {mosque.events.length > 0 ? (
                  <div className="space-y-4">
                    {mosque.events.map((event) => (
                      <Card key={event.id}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-lg">{event.title}</CardTitle>
                              <CardDescription>{event.description}</CardDescription>
                            </div>
                            <Badge variant="outline">{event.type}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {event.date}
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {event.time}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              {event.location}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="text-center py-8">
                      <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Aucun événement programmé</h3>
                      <p className="text-muted-foreground">
                        Aucun événement n'est actuellement programmé dans cette mosquée.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="location" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Localisation</CardTitle>
                    <CardDescription>Adresse et carte de la mosquée</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Adresse complète</h4>
                        <p className="text-muted-foreground">{mosque.address}</p>
                        <p className="text-muted-foreground">{mosque.city}</p>
                      </div>

                      <Separator />

                      <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                        {/* Simulated Map */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100">
                          <div className="absolute inset-0 opacity-20">
                            <svg className="w-full h-full" viewBox="0 0 300 200">
                              <path d="M0,100 Q75,50 150,100 T300,100" stroke="#94a3b8" strokeWidth="2" fill="none" />
                              <path d="M150,0 Q100,50 150,100 T150,200" stroke="#94a3b8" strokeWidth="2" fill="none" />
                            </svg>
                          </div>

                          {/* Mosque marker */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <div className="bg-primary text-primary-foreground p-3 rounded-full shadow-lg">
                              <MapPin className="h-6 w-6" />
                            </div>
                          </div>
                        </div>

                        <div className="absolute bottom-4 left-4 bg-white p-2 rounded shadow-lg">
                          <p className="text-xs text-muted-foreground">Carte interactive simulée</p>
                        </div>
                      </div>

                      <Button
                        className="w-full"
                        onClick={() =>
                          window.open(`https://maps.google.com/?q=${mosque.latitude},${mosque.longitude}`, "_blank")
                        }
                      >
                        <NavigationIcon className="h-4 w-4 mr-2" />
                        Ouvrir dans Google Maps
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{mosque.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {mosque.address}, {mosque.city}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Imam: {mosque.imam}</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Phone className="h-4 w-4 mr-2" />
                  Appeler la mosquée
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="h-4 w-4 mr-2" />
                  Voir les événements
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Star className="h-4 w-4 mr-2" />
                  Laisser un avis
                </Button>
              </CardContent>
            </Card>

            {/* Nearby Mosques */}
            <Card>
              <CardHeader>
                <CardTitle>Mosquées à proximité</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockMosques
                  .filter((m) => m.id !== mosque.id)
                  .slice(0, 3)
                  .map((nearbyMosque) => (
                    <div
                      key={nearbyMosque.id}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted cursor-pointer"
                    >
                      <img
                        src={nearbyMosque.image || "/placeholder.svg?height=40&width=40"}
                        alt={nearbyMosque.name}
                        className="w-10 h-10 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{nearbyMosque.name}</p>
                        <p className="text-xs text-muted-foreground">{nearbyMosque.city}</p>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/mosquees/${nearbyMosque.id}`}>Voir</Link>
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
