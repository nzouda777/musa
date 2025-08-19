"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Heart, NavigationIcon, Search } from "lucide-react"
import { mockMosques, type Mosque } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function MosqueesPage() {
  const [mosques, setMosques] = useState<Mosque[]>(mockMosques)
  const [filteredMosques, setFilteredMosques] = useState<Mosque[]>(mockMosques)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCity, setSelectedCity] = useState<string>("all")
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [favorites, setFavorites] = useState<string[]>([])
  const { user } = useAuth()
  const { toast } = useToast()

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.log("Geolocation error:", error)
          // Default to Paris coordinates
          setUserLocation({ lat: 48.8566, lng: 2.3522 })
        },
      )
    } else {
      // Default to Paris coordinates
      setUserLocation({ lat: 48.8566, lng: 2.3522 })
    }
  }, [])

  // Calculate distance between two points
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371 // Earth's radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180)
    const dLng = (lng2 - lng1) * (Math.PI / 180)
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  // Sort mosques by distance
  const sortedMosques = userLocation
    ? filteredMosques
        .map((mosque) => ({
          ...mosque,
          distance: calculateDistance(userLocation.lat, userLocation.lng, mosque.latitude, mosque.longitude),
        }))
        .sort((a, b) => a.distance - b.distance)
    : filteredMosques

  // Filter mosques
  useEffect(() => {
    let filtered = mosques

    if (searchQuery) {
      filtered = filtered.filter(
        (mosque) =>
          mosque.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          mosque.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          mosque.imam.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (selectedCity !== "all") {
      filtered = filtered.filter((mosque) => mosque.city === selectedCity)
    }

    setFilteredMosques(filtered)
  }, [searchQuery, selectedCity, mosques])

  const toggleFavorite = (mosqueId: string) => {
    if (!user) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour ajouter des favoris.",
        variant: "destructive",
      })
      return
    }

    setFavorites((prev) => {
      const newFavorites = prev.includes(mosqueId) ? prev.filter((id) => id !== mosqueId) : [...prev, mosqueId]

      toast({
        title: prev.includes(mosqueId) ? "Retiré des favoris" : "Ajouté aux favoris",
        description: prev.includes(mosqueId)
          ? "La mosquée a été retirée de vos favoris."
          : "La mosquée a été ajoutée à vos favoris.",
      })

      return newFavorites
    })
  }

  const cities = Array.from(new Set(mosques.map((mosque) => mosque.city)))

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Mosquées</h1>
          <p className="text-muted-foreground">Trouvez les mosquées près de chez vous</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher une mosquée, ville ou imam..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filtrer par ville" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les villes</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="list" className="w-full">
          <TabsList className="hidden gr id w-full grid-cols-2">
            <TabsTrigger value="list">Liste</TabsTrigger>
            <TabsTrigger value="map">Carte</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-6">
            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
              {sortedMosques.map((mosque) => (
                <Card key={mosque.id} className="overflow-hidden py-0">
                  <div className="md:flex flex-col">
                    <div className="w-full">
                      <img
                        src={mosque.image || "/placeholder.svg?height=200&width=300"}
                        alt={mosque.name}
                        className="w-full h-72 object-cover"
                      />
                    </div>
                    <div className="w-full p-6">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{mosque.name}</h3>
                          <div className="flex items-center text-muted-foreground mb-0.5">
                            <MapPin className="h-4 w-4 mr-2" />
                            <span className="text-sm">
                              {mosque.address}, {mosque.city}
                            </span>
                          </div>
                          {userLocation && (
                            <div className="flex items-center text-muted-foreground mb-0.5 !hidden">
                              <NavigationIcon className="h-4 w-4 mr-2" />
                              <span className="text-sm">
                                À{" "}
                                {calculateDistance(
                                  userLocation.lat,
                                  userLocation.lng,
                                  mosque.latitude,
                                  mosque.longitude,
                                ).toFixed(1)}{" "}
                                km
                              </span>
                            </div>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFavorite(mosque.id)}
                          className={favorites.includes(mosque.id) ? "text-red-500" : ""}
                        >
                          <Heart className={`h-4 w-4 ${favorites.includes(mosque.id) ? "fill-current" : ""}`} />
                        </Button>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center text-sm">
                          <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span>{mosque.phone}</span>
                        </div>

                        <div>
                          <p className="text-sm font-medium mb-2">Imam: {mosque.imam}</p>
                        </div>

                        <div className="hidden">
                          <p className="text-sm font-medium mb-2">Services:</p>
                          <div className="flex flex-wrap gap-2">
                            {mosque.services.map((service, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="hidden">
                          <p className="text-sm font-medium mb-2">Horaires de prière:</p>
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
                            <div className="text-center">
                              <div className="font-medium">Fajr</div>
                              <div className="text-muted-foreground">{mosque.prayerTimes.fajr}</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">Dhuhr</div>
                              <div className="text-muted-foreground">{mosque.prayerTimes.dhuhr}</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">Asr</div>
                              <div className="text-muted-foreground">{mosque.prayerTimes.asr}</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">Maghrib</div>
                              <div className="text-muted-foreground">{mosque.prayerTimes.maghrib}</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">Isha</div>
                              <div className="text-muted-foreground">{mosque.prayerTimes.isha}</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4">
                          <div className="flex items-center space-x-2">
                            {mosque.events.length > 0 && (
                              <Badge variant="outline" className="text-xs">
                                {mosque.events.length} événement{mosque.events.length > 1 ? "s" : ""}
                              </Badge>
                            )}
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/mosquees/${mosque.id}`}>Voir détails</Link>
                            </Button>
                            <Button
                              size="sm"
                              onClick={() =>
                                window.open(
                                  `https://maps.google.com/?q=${mosque.latitude},${mosque.longitude}`,
                                  "_blank",
                                )
                              }
                            >
                              Itinéraire
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {filteredMosques.length === 0 && (
              <div className="text-center py-12">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Aucune mosquée trouvée</h3>
                <p className="text-muted-foreground">Essayez de modifier vos critères de recherche.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="map" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>Carte Interactive</span>
                </CardTitle>
                <CardDescription>Cliquez sur les marqueurs pour voir les détails des mosquées</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                  {/* Simulated Map Interface */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100">
                    <div className="absolute inset-0 opacity-20">
                      <svg className="w-full h-full" viewBox="0 0 400 300">
                        {/* Simulated map roads */}
                        <path d="M0,150 Q100,100 200,150 T400,150" stroke="#94a3b8" strokeWidth="2" fill="none" />
                        <path d="M200,0 Q150,100 200,200 T200,300" stroke="#94a3b8" strokeWidth="2" fill="none" />
                        <path d="M0,100 L400,100" stroke="#e2e8f0" strokeWidth="1" fill="none" />
                        <path d="M0,200 L400,200" stroke="#e2e8f0" strokeWidth="1" fill="none" />
                      </svg>
                    </div>

                    {/* Mosque markers */}
                    {sortedMosques.slice(0, 5).map((mosque, index) => (
                      <div
                        key={mosque.id}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                        style={{
                          left: `${20 + index * 15}%`,
                          top: `${30 + (index % 2) * 20}%`,
                        }}
                        onClick={() => window.open(`/mosquees/${mosque.id}`, "_blank")}
                      >
                        <div className="bg-primary text-primary-foreground p-2 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                          <MapPin className="h-4 w-4" />
                        </div>
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                          <p className="text-xs font-medium">{mosque.name}</p>
                          <p className="text-xs text-muted-foreground">{mosque.city}</p>
                        </div>
                      </div>
                    ))}

                    {/* User location marker */}
                    {userLocation && (
                      <div
                        className="absolute transform -translate-x-1/2 -translate-y-1/2"
                        style={{ left: "50%", top: "50%" }}
                      >
                        <div className="bg-blue-500 text-white p-2 rounded-full shadow-lg animate-pulse">
                          <div className="h-3 w-3 bg-white rounded-full"></div>
                        </div>
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-blue-500 text-white p-1 rounded text-xs whitespace-nowrap">
                          Votre position
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="absolute bottom-4 left-4 bg-white p-2 rounded shadow-lg">
                    <p className="text-xs text-muted-foreground">Carte interactive simulée</p>
                    <p className="text-xs text-muted-foreground">
                      {filteredMosques.length} mosquée{filteredMosques.length > 1 ? "s" : ""} trouvée
                      {filteredMosques.length > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sortedMosques.slice(0, 6).map((mosque) => (
                    <Card key={mosque.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-sm">{mosque.name}</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleFavorite(mosque.id)
                            }}
                            className={`h-6 w-6 p-0 ${favorites.includes(mosque.id) ? "text-red-500" : ""}`}
                          >
                            <Heart className={`h-3 w-3 ${favorites.includes(mosque.id) ? "fill-current" : ""}`} />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{mosque.city}</p>
                        {userLocation && (
                          <p className="text-xs text-muted-foreground">
                            À{" "}
                            {calculateDistance(
                              userLocation.lat,
                              userLocation.lng,
                              mosque.latitude,
                              mosque.longitude,
                            ).toFixed(1)}{" "}
                            km
                          </p>
                        )}
                        <Button variant="outline" size="sm" className="w-full mt-2 bg-transparent" asChild>
                          <Link href={`/mosquees/${mosque.id}`}>Voir détails</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
