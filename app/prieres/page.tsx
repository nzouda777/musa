"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Clock, MapPin, Bell, BellOff, Compass, Sun, Moon, Star, Volume2, VolumeX, Smartphone } from "lucide-react"
import { mockPrayerTimes, type PrayerTimes } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

interface NotificationSettings {
  adhan: boolean
  reminder15min: boolean
  reminder5min: boolean
  vibration: boolean
  sound: boolean
}

interface CalculationMethod {
  id: string
  name: string
  description: string
}

const calculationMethods: CalculationMethod[] = [
  {
    id: "mwl",
    name: "Muslim World League",
    description: "Méthode standard utilisée dans la plupart des pays",
  },
  {
    id: "isna",
    name: "Islamic Society of North America",
    description: "Utilisée en Amérique du Nord",
  },
  {
    id: "egypt",
    name: "Egyptian General Authority",
    description: "Autorité générale égyptienne des affaires islamiques",
  },
  {
    id: "makkah",
    name: "Umm Al-Qura University, Makkah",
    description: "Université Umm Al-Qura, La Mecque",
  },
  {
    id: "karachi",
    name: "University of Islamic Sciences, Karachi",
    description: "Université des sciences islamiques, Karachi",
  },
]

export default function PrayerTimesPage() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [currentTab, setCurrentTab] = useState("notifications")
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes>(mockPrayerTimes)
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string; remaining: string } | null>(null)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number; city: string } | null>(null)
  const [calculationMethod, setCalculationMethod] = useState("mwl")
  const [notifications, setNotifications] = useState<NotificationSettings>({
    adhan: true,
    reminder15min: true,
    reminder5min: false,
    vibration: true,
    sound: true,
  })
  const [permissionGranted, setPermissionGranted] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            city: "Position actuelle",
          })
          // Simulate prayer times calculation based on location
          calculatePrayerTimes(position.coords.latitude, position.coords.longitude)
        },
        (error) => {
          console.log("Geolocation error:", error)
          setUserLocation({
            lat: 48.8566,
            lng: 2.3522,
            city: "Paris, France",
          })
        },
      )
    }
  }, [])

  // Calculate next prayer and remaining time
  useEffect(() => {
    const now = new Date()
    const currentTimeStr = now.toTimeString().slice(0, 5)

    const prayers = [
      { name: "Fajr", time: prayerTimes.fajr, icon: "🌅" },
      { name: "Dhuhr", time: prayerTimes.dhuhr, icon: "☀️" },
      { name: "Asr", time: prayerTimes.asr, icon: "🌤️" },
      { name: "Maghrib", time: prayerTimes.maghrib, icon: "🌅" },
      { name: "Isha", time: prayerTimes.isha, icon: "🌙" },
    ]

    let next = prayers.find((prayer) => prayer.time > currentTimeStr)
    if (!next) {
      // If no prayer left today, next is Fajr tomorrow
      next = { ...prayers[0], time: prayers[0].time }
    }

    // Calculate remaining time
    const [hours, minutes] = next.time.split(":").map(Number)
    const prayerTime = new Date()
    prayerTime.setHours(hours, minutes, 0, 0)

    if (prayerTime <= now) {
      prayerTime.setDate(prayerTime.getDate() + 1)
    }

    const diff = prayerTime.getTime() - now.getTime()
    const remainingHours = Math.floor(diff / (1000 * 60 * 60))
    const remainingMinutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

    setNextPrayer({
      name: next.name,
      time: next.time,
      remaining: `${remainingHours}h ${remainingMinutes}min`,
    })
  }, [currentTime, prayerTimes])

  const calculatePrayerTimes = (lat: number, lng: number) => {
    // Simulate prayer times calculation based on coordinates
    // In a real app, you would use a prayer times calculation library
    const baseTime = new Date()
    const newPrayerTimes: PrayerTimes = {
      fajr: "05:32",
      sunrise: "07:15",
      dhuhr: "13:18",
      asr: "16:47",
      maghrib: "19:22",
      isha: "21:03",
      date: baseTime.toLocaleDateString("fr-FR"),
      location: userLocation?.city || "Position actuelle",
    }

    setPrayerTimes(newPrayerTimes)
    toast({
      title: "Horaires mis à jour",
      description: "Les horaires de prière ont été recalculés selon votre position.",
    })
  }

  const requestNotificationPermission = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission()
      setPermissionGranted(permission === "granted")

      if (permission === "granted") {
        toast({
          title: "Notifications activées",
          description: "Vous recevrez des notifications pour les horaires de prière.",
        })
      } else {
        toast({
          title: "Notifications refusées",
          description: "Vous ne recevrez pas de notifications.",
          variant: "destructive",
        })
      }
    }
  }

  const updateNotificationSetting = (key: keyof NotificationSettings, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [key]: value }))

    if (value && !permissionGranted) {
      requestNotificationPermission()
    }

    toast({
      title: value ? "Notification activée" : "Notification désactivée",
      description: `${key === "adhan" ? "Adhan" : key === "reminder15min" ? "Rappel 15min" : key === "reminder5min" ? "Rappel 5min" : key === "vibration" ? "Vibration" : "Son"} ${value ? "activé" : "désactivé"}.`,
    })
  }

  const changeCalculationMethod = (methodId: string) => {
    setCalculationMethod(methodId)
    const method = calculationMethods.find((m) => m.id === methodId)

    // Simulate recalculation with new method
    if (userLocation) {
      calculatePrayerTimes(userLocation.lat, userLocation.lng)
    }

    toast({
      title: "Méthode de calcul mise à jour",
      description: `Utilisation de la méthode: ${method?.name}`,
    })
  }

  const getPrayerIcon = (prayerName: string) => {
    switch (prayerName.toLowerCase()) {
      case "fajr":
        return <Sun className="h-6 w-6 text-orange-500" />
      case "dhuhr":
        return <Sun className="h-6 w-6 text-yellow-500" />
      case "asr":
        return <Sun className="h-6 w-6 text-orange-400" />
      case "maghrib":
        return <Moon className="h-6 w-6 text-purple-500" />
      case "isha":
        return <Star className="h-6 w-6 text-blue-500" />
      default:
        return <Clock className="h-6 w-6" />
    }
  }

  const prayerNames = {
    fajr: "Fajr",
    sunrise: "Lever du soleil",
    dhuhr: "Dhuhr",
    asr: "Asr",
    maghrib: "Maghrib",
    isha: "Isha",
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Horaires de Prière</h1>
          <p className="text-muted-foreground">Horaires précis basés sur votre localisation</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current Time and Next Prayer */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="prayer-time-glow">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl calligraphy-text text-primary">Heure Actuelle</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-mono font-bold mb-2">
                    {currentTime.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {currentTime.toLocaleDateString("fr-FR", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                </CardContent>
              </Card>

              {nextPrayer && (
                <Card className="border-primary/20 bg-primary/5">
                  <CardHeader className="text-center">
                    <CardTitle className="text-xl md:text-primary text-white">Prochaine Prière</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="flex items-center flex-col md:flex-row justify-center space-x-2 mb-2 text-2xl ">
                      {getPrayerIcon(nextPrayer.name)}
                      <span className="font-bold md:text-black text-white">{nextPrayer.name}</span>
                    </div>
                    <div className="text-4xl font-mono font-bold  md:text-primary text-white mb-2">{nextPrayer.time}</div>
                    <Badge variant="secondary">Dans {nextPrayer.remaining}</Badge>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Prayer Times Grid */}
            <Card className="mt-8 mb-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>Horaires du Jour</span>
                </CardTitle>
                <CardDescription>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{prayerTimes.location}</span>
                    <Badge variant="outline">{prayerTimes.date}</Badge>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(prayerTimes).map(([key, time]) => {
                    if (key === "date" || key === "location") return null

                    const isNext = nextPrayer?.name.toLowerCase() === key
                    const prayerName = prayerNames[key as keyof typeof prayerNames]

                    return (
                      <div
                        key={key}
                        className={`p-4 rounded-lg border transition-all ${
                          isNext ? "border-primary bg-primary/10 shadow-md" : "border-border bg-card hover:bg-muted/50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getPrayerIcon(key)}
                            <span className="font-medium">{prayerName}</span>
                          </div>
                          {isNext && <Badge className="bg-primary text-primary-foreground text-xs">Suivante</Badge>}
                        </div>
                        <div className="text-2xl font-mono font-bold">{time}</div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Settings */}
            <Tabs onValueChange={setCurrentTab} value={currentTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">

                <TabsTrigger className={ currentTab === "notifications" ? "bg-primary text-black" : "" } value="notifications">Notifications</TabsTrigger>
                <TabsTrigger className={ currentTab === "calculation" ? "bg-primary text-black" : "" } value="calculation">Calcul</TabsTrigger>
                <TabsTrigger className={ currentTab === "location" ? "bg-primary text-black" : "" } value="location">Localisation</TabsTrigger>
              </TabsList>

              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Bell className="h-5 w-5 text-primary" />
                      <span>Paramètres de Notification</span>
                    </CardTitle>
                    <CardDescription>
                      Configurez vos préférences de notification pour les horaires de prière
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {!permissionGranted && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <BellOff className="h-4 w-4 text-yellow-600" />
                          <span className="font-medium text-yellow-800">Notifications désactivées</span>
                        </div>
                        <p className="text-sm text-yellow-700 mb-3">
                          Autorisez les notifications pour recevoir les rappels de prière.
                        </p>
                        <Button size="sm" onClick={requestNotificationPermission}>
                          Activer les notifications
                        </Button>
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="adhan" className="font-medium">
                            Adhan (Appel à la prière)
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Notification sonore à l'heure exacte de chaque prière
                          </p>
                        </div>
                        <Switch
                          id="adhan"
                          checked={notifications.adhan}
                          onCheckedChange={(checked) => updateNotificationSetting("adhan", checked)}
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="reminder15" className="font-medium">
                            Rappel 15 minutes avant
                          </Label>
                          <p className="text-sm text-muted-foreground">Notification 15 minutes avant chaque prière</p>
                        </div>
                        <Switch
                          id="reminder15"
                          checked={notifications.reminder15min}
                          onCheckedChange={(checked) => updateNotificationSetting("reminder15min", checked)}
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="reminder5" className="font-medium">
                            Rappel 5 minutes avant
                          </Label>
                          <p className="text-sm text-muted-foreground">Notification 5 minutes avant chaque prière</p>
                        </div>
                        <Switch
                          id="reminder5"
                          checked={notifications.reminder5min}
                          onCheckedChange={(checked) => updateNotificationSetting("reminder5min", checked)}
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="vibration" className="font-medium">
                            Vibration
                          </Label>
                          <p className="text-sm text-muted-foreground">Vibration du téléphone avec les notifications</p>
                        </div>
                        <Switch
                          id="vibration"
                          checked={notifications.vibration}
                          onCheckedChange={(checked) => updateNotificationSetting("vibration", checked)}
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="sound" className="font-medium">
                            Son
                          </Label>
                          <p className="text-sm text-muted-foreground">Son des notifications</p>
                        </div>
                        <Switch
                          id="sound"
                          checked={notifications.sound}
                          onCheckedChange={(checked) => updateNotificationSetting("sound", checked)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="calculation" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Compass className="h-5 w-5 text-primary" />
                      <span>Méthode de Calcul</span>
                    </CardTitle>
                    <CardDescription>
                      Choisissez la méthode de calcul des horaires de prière selon votre région
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Select value={calculationMethod} onValueChange={changeCalculationMethod}>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner une méthode" />
                        </SelectTrigger>
                        <SelectContent>
                          {calculationMethods.map((method) => (
                            <SelectItem key={method.id} value={method.id}>
                              {method.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      {calculationMethods
                        .filter((method) => method.id === calculationMethod)
                        .map((method) => (
                          <div key={method.id} className="bg-muted p-4 rounded-lg">
                            <h4 className="font-medium mb-2">{method.name}</h4>
                            <p className="text-sm text-muted-foreground">{method.description}</p>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="location" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      <span>Localisation</span>
                    </CardTitle>
                    <CardDescription>Gérez votre position pour des horaires précis</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {userLocation ? (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <MapPin className="h-4 w-4 text-green-600" />
                          <span className="font-medium text-green-800">Position détectée</span>
                        </div>
                        <p className="text-sm text-green-700 mb-3">{userLocation.city}</p>
                        <p className="text-xs text-green-600">
                          Lat: {userLocation.lat.toFixed(4)}, Lng: {userLocation.lng.toFixed(4)}
                        </p>
                      </div>
                    ) : (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <MapPin className="h-4 w-4 text-yellow-600" />
                          <span className="font-medium text-yellow-800">Position non détectée</span>
                        </div>
                        <p className="text-sm text-yellow-700 mb-3">
                          Autorisez la géolocalisation pour des horaires précis.
                        </p>
                      </div>
                    )}

                    <Button
                      onClick={() => {
                        if (navigator.geolocation) {
                          navigator.geolocation.getCurrentPosition(
                            (position) => {
                              setUserLocation({
                                lat: position.coords.latitude,
                                lng: position.coords.longitude,
                                city: "Position mise à jour",
                              })
                              calculatePrayerTimes(position.coords.latitude, position.coords.longitude)
                            },
                            (error) => {
                              toast({
                                title: "Erreur de géolocalisation",
                                description: "Impossible d'obtenir votre position.",
                                variant: "destructive",
                              })
                            },
                          )
                        }
                      }}
                      className="w-full"
                    >
                      <MapPin className="h-4 w-4 mr-2" />
                      Mettre à jour ma position
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions Rapides</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => {
                    if (userLocation) {
                      calculatePrayerTimes(userLocation.lat, userLocation.lng)
                    }
                  }}
                >
                  <Clock className="h-4 w-4 mr-2" />
                  Actualiser les horaires
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={requestNotificationPermission}
                >
                  {notifications.sound ? <Volume2 className="h-4 w-4 mr-2" /> : <VolumeX className="h-4 w-4 mr-2" />}
                  {notifications.sound ? "Désactiver le son" : "Activer le son"}
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Smartphone className="h-4 w-4 mr-2" />
                  Installer l'app
                </Button>
              </CardContent>
            </Card>

            {/* Prayer Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Statistiques</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">5</div>
                  <div className="text-sm text-muted-foreground">Prières quotidiennes</div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-green-600">
                      {notifications.adhan || notifications.reminder15min ? "ON" : "OFF"}
                    </div>
                    <div className="text-xs text-muted-foreground">Notifications</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-blue-600">
                      {calculationMethods.find((m) => m.id === calculationMethod)?.name.split(" ")[0]}
                    </div>
                    <div className="text-xs text-muted-foreground">Méthode</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Islamic Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Calendrier Islamique</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-primary mb-2">15 Ramadan 1445</div>
                  <div className="text-sm text-muted-foreground">Calendrier Hijri</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
