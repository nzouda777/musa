import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  User,
  Heart,
  BookOpen,
  MapPin,
  Clock,
  Download,
  Settings,
  Bell,
  Calendar,
  TrendingUp,
  Award,
} from "lucide-react"
import mockData from "@/lib/mock-data.json"

export default function DashboardPage() {
  const { user } = mockData

  // Calculate user stats
  const totalDonated = user.donations.reduce((sum, d) => sum + d.amount, 0)
  const favoriteMosques = user.favorites.mosques.length
  const favoriteCourses = user.favorites.courses.length

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto py-8 px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Tableau de bord</h1>
            <p className="text-muted-foreground">Bienvenue, {user.name}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="bg-transparent">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent">
              <Settings className="h-4 w-4 mr-2" />
              Paramètres
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total des dons</p>
                  <p className="text-2xl font-bold text-primary">{totalDonated}€</p>
                </div>
                <Heart className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Cours suivis</p>
                  <p className="text-2xl font-bold text-foreground">{favoriteCourses}</p>
                </div>
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Mosquées favorites</p>
                  <p className="text-2xl font-bold text-foreground">{favoriteMosques}</p>
                </div>
                <MapPin className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Membre depuis</p>
                  <p className="text-2xl font-bold text-foreground">
                    {Math.floor((Date.now() - new Date(user.joinDate).getTime()) / (1000 * 60 * 60 * 24 * 30))} mois
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Profile Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profil
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback className="bg-primary/10 text-primary text-lg">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{user.name}</h3>
                    <p className="text-muted-foreground">{user.email}</p>
                    <Badge variant="outline" className="mt-2">
                      Membre actif
                    </Badge>
                  </div>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Modifier le profil
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Date d'inscription</p>
                    <p className="font-medium">{new Date(user.joinDate).toLocaleDateString("fr-FR")}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Statut</p>
                    <p className="font-medium text-green-600">Actif</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs Content */}
            <Tabs defaultValue="donations" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="donations">Dons</TabsTrigger>
                <TabsTrigger value="courses">Cours</TabsTrigger>
                <TabsTrigger value="favorites">Favoris</TabsTrigger>
                <TabsTrigger value="activity">Activité</TabsTrigger>
              </TabsList>

              <TabsContent value="donations" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Historique des dons</span>
                      <Badge variant="outline">{user.donations.length} dons</Badge>
                    </CardTitle>
                    <CardDescription>Vos contributions à la communauté</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {user.donations.map((donation) => (
                        <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <Heart className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{donation.campaign}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(donation.date).toLocaleDateString("fr-FR")}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-primary">{donation.amount}€</p>
                            <Button variant="ghost" size="sm" className="text-xs">
                              <Download className="h-3 w-3 mr-1" />
                              Reçu
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="courses" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Mes cours</CardTitle>
                    <CardDescription>Cours auxquels vous êtes inscrit</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockData.courses
                        .filter((course) => user.favorites.courses.includes(course.id))
                        .map((course) => (
                          <div key={course.id} className="flex items-center gap-4 p-4 border rounded-lg">
                            <img
                              src={course.image || "/placeholder.svg?height=60&width=80&query=course thumbnail"}
                              alt={course.title}
                              className="w-20 h-15 rounded object-cover"
                            />
                            <div className="flex-1">
                              <h3 className="font-semibold mb-1">{course.title}</h3>
                              <p className="text-sm text-muted-foreground mb-2">{course.instructor}</p>
                              <div className="flex items-center gap-4">
                                <Progress value={65} className="flex-1 h-2" />
                                <span className="text-sm text-muted-foreground">65%</span>
                              </div>
                            </div>
                            <Button size="sm">Continuer</Button>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="favorites" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Favorite Mosques */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Mosquées favorites</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {mockData.mosques
                          .filter((mosque) => user.favorites.mosques.includes(mosque.id))
                          .map((mosque) => (
                            <div key={mosque.id} className="flex items-center gap-3 p-3 border rounded-lg">
                              <MapPin className="h-5 w-5 text-primary" />
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm truncate">{mosque.name}</p>
                                <p className="text-xs text-muted-foreground">{mosque.distance}</p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Favorite Imams */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Imams suivis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {user.favorites.imams.map((imam, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                {imam
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm">{imam}</p>
                              <p className="text-xs text-muted-foreground">Imam</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Activité récente</CardTitle>
                    <CardDescription>Vos dernières actions sur la plateforme</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          action: "Don effectué",
                          details: "Construction Nouvelle Mosquée - 250€",
                          time: "Il y a 2 jours",
                          icon: Heart,
                        },
                        {
                          action: "Cours terminé",
                          details: "Apprentissage du Coran - Niveau Débutant",
                          time: "Il y a 1 semaine",
                          icon: BookOpen,
                        },
                        {
                          action: "Mosquée ajoutée aux favoris",
                          details: "Centre Islamique de Belleville",
                          time: "Il y a 2 semaines",
                          icon: MapPin,
                        },
                        {
                          action: "Inscription",
                          details: "Création du compte",
                          time: new Date(user.joinDate).toLocaleDateString("fr-FR"),
                          icon: User,
                        },
                      ].map((activity, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <activity.icon className="h-4 w-4 text-primary" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{activity.action}</p>
                            <p className="text-xs text-muted-foreground">{activity.details}</p>
                          </div>
                          <span className="text-xs text-muted-foreground">{activity.time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Prayer Times Widget */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Prochaine prière
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary mb-1">Maghrib</p>
                  <p className="text-lg font-semibold mb-2">17:45</p>
                  <p className="text-sm text-muted-foreground">Dans 2h 15min</p>
                  <Button size="sm" className="mt-3 w-full">
                    Voir tous les horaires
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Réalisations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Heart className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Donateur généreux</p>
                      <p className="text-xs text-muted-foreground">Plus de 300€ donnés</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Étudiant assidu</p>
                      <p className="text-xs text-muted-foreground">2/3 cours terminés</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <Heart className="h-4 w-4 mr-2" />
                  Faire un don
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <MapPin className="h-4 w-4 mr-2" />
                  Trouver une mosquée
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Parcourir les cours
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Settings className="h-4 w-4 mr-2" />
                  Paramètres
                </Button>
              </CardContent>
            </Card>

            {/* Community Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Statistiques communauté
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Membres actifs</span>
                  <span className="font-medium">2,450</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dons ce mois</span>
                  <span className="font-medium">45,200€</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cours suivis</span>
                  <span className="font-medium">1,230</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sermons écoutés</span>
                  <span className="font-medium">3,450</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
