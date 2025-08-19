import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  Heart,
  MapPin,
  BookOpen,
  Mic,
  TrendingUp,
  AlertCircle,
  Settings,
  BarChart3,
  Calendar,
  Eye,
} from "lucide-react"
import mockData from "@/lib/mock-data.json"

export default function AdminPage() {
  const { donations, mosques, courses, sermons } = mockData

  // Calculate admin stats
  const totalDonations = donations.reduce((sum, d) => sum + d.raised, 0)
  const totalDonors = donations.reduce((sum, d) => sum + d.donors, 0)
  const totalStudents = courses.reduce((sum, c) => sum + c.students, 0)
  const totalViews = sermons.reduce((sum, s) => sum + s.views, 0)

  const recentActivities = [
    { type: "donation", message: "Nouveau don de 150€ pour Construction Nouvelle Mosquée", time: "Il y a 5 min" },
    { type: "user", message: "Nouvel utilisateur inscrit: Fatima K.", time: "Il y a 12 min" },
    { type: "course", message: "Cours 'Hadith et Sunnah' publié", time: "Il y a 1h" },
    { type: "mosque", message: "Mosquée Omar Ibn Al-Khattab mise à jour", time: "Il y a 2h" },
    { type: "sermon", message: "Nouveau sermon ajouté par Imam Al-Rashid", time: "Il y a 3h" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto py-8 px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Administration</h1>
            <p className="text-muted-foreground">Gérez votre communauté musulmane</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="bg-transparent">
              <Settings className="h-4 w-4 mr-2" />
              Paramètres
            </Button>
            <Button size="sm">
              <BarChart3 className="h-4 w-4 mr-2" />
              Rapports
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total collecté</p>
                  <p className="text-2xl font-bold text-primary">{totalDonations.toLocaleString()}€</p>
                  <p className="text-xs text-green-600 mt-1">+12% ce mois</p>
                </div>
                <Heart className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Utilisateurs actifs</p>
                  <p className="text-2xl font-bold text-foreground">2,450</p>
                  <p className="text-xs text-green-600 mt-1">+8% ce mois</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Étudiants inscrits</p>
                  <p className="text-2xl font-bold text-foreground">{totalStudents}</p>
                  <p className="text-xs text-green-600 mt-1">+15% ce mois</p>
                </div>
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Vues sermons</p>
                  <p className="text-2xl font-bold text-foreground">{totalViews.toLocaleString()}</p>
                  <p className="text-xs text-green-600 mt-1">+22% ce mois</p>
                </div>
                <Eye className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Management Tabs */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="donations" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="donations">Dons</TabsTrigger>
                <TabsTrigger value="mosques">Mosquées</TabsTrigger>
                <TabsTrigger value="courses">Cours</TabsTrigger>
                <TabsTrigger value="sermons">Sermons</TabsTrigger>
                <TabsTrigger value="users">Utilisateurs</TabsTrigger>
              </TabsList>

              <TabsContent value="donations" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Gestion des dons</CardTitle>
                        <CardDescription>Campagnes et statistiques</CardDescription>
                      </div>
                      <Button size="sm">Nouvelle campagne</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {donations.map((donation) => (
                        <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <img
                              src={donation.image || "/placeholder.svg?height=50&width=50&query=donation campaign"}
                              alt={donation.title}
                              className="w-12 h-12 rounded object-cover"
                            />
                            <div>
                              <h3 className="font-semibold">{donation.title}</h3>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>
                                  {donation.raised.toLocaleString()}€ / {donation.goal.toLocaleString()}€
                                </span>
                                <span>{donation.donors} donateurs</span>
                                {donation.urgent && <Badge variant="destructive">Urgent</Badge>}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Modifier
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Stats
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="mosques" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Gestion des mosquées</CardTitle>
                        <CardDescription>Répertoire et informations</CardDescription>
                      </div>
                      <Button size="sm">Ajouter mosquée</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mosques.map((mosque) => (
                        <div key={mosque.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <img
                              src={mosque.image || "/placeholder.svg?height=50&width=50&query=mosque"}
                              alt={mosque.name}
                              className="w-12 h-12 rounded object-cover"
                            />
                            <div>
                              <h3 className="font-semibold">{mosque.name}</h3>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{mosque.imam}</span>
                                <span>{mosque.services.length} services</span>
                                <Badge variant="outline">Actif</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Modifier
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Horaires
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
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Gestion des cours</CardTitle>
                        <CardDescription>Contenu éducatif et instructeurs</CardDescription>
                      </div>
                      <Button size="sm">Nouveau cours</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {courses.map((course) => (
                        <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <img
                              src={course.image || "/placeholder.svg?height=50&width=50&query=course"}
                              alt={course.title}
                              className="w-12 h-12 rounded object-cover"
                            />
                            <div>
                              <h3 className="font-semibold">{course.title}</h3>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{course.instructor}</span>
                                <span>{course.students} étudiants</span>
                                <Badge variant="outline">{course.category}</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Modifier
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Analytics
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="sermons" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Gestion des sermons</CardTitle>
                        <CardDescription>Contenu audio et vidéo</CardDescription>
                      </div>
                      <Button size="sm">Nouveau sermon</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {sermons.map((sermon) => (
                        <div key={sermon.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-muted/50 rounded flex items-center justify-center">
                              <Mic className="h-6 w-6 text-muted-foreground" />
                            </div>
                            <div>
                              <h3 className="font-semibold">{sermon.title}</h3>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{sermon.imam}</span>
                                <span>{sermon.views.toLocaleString()} vues</span>
                                <Badge variant="outline">{sermon.category}</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Modifier
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Stats
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="users" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Gestion des utilisateurs</CardTitle>
                        <CardDescription>Membres de la communauté</CardDescription>
                      </div>
                      <Button size="sm">Exporter données</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          name: "Ahmed Benali",
                          email: "ahmed.benali@email.com",
                          status: "Actif",
                          joined: "2023-06-15",
                        },
                        { name: "Fatima Zahra", email: "fatima.z@email.com", status: "Actif", joined: "2023-07-20" },
                        {
                          name: "Mohammed Hassan",
                          email: "m.hassan@email.com",
                          status: "Inactif",
                          joined: "2023-05-10",
                        },
                        { name: "Aisha Kone", email: "aisha.k@email.com", status: "Actif", joined: "2023-08-05" },
                      ].map((user, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="text-primary font-semibold">
                                {user.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </span>
                            </div>
                            <div>
                              <h3 className="font-semibold">{user.name}</h3>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{user.email}</span>
                                <span>Inscrit: {new Date(user.joined).toLocaleDateString("fr-FR")}</span>
                                <Badge variant={user.status === "Actif" ? "default" : "secondary"}>{user.status}</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Voir profil
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Actions
                            </Button>
                          </div>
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
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Activité récente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{activity.message}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Alertes système
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                      <p className="text-sm font-medium text-yellow-800">Sauvegarde en attente</p>
                    </div>
                    <p className="text-xs text-yellow-700 mt-1">Dernière sauvegarde il y a 3 jours</p>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-blue-600" />
                      <p className="text-sm font-medium text-blue-800">Mise à jour disponible</p>
                    </div>
                    <p className="text-xs text-blue-700 mt-1">Version 2.1.0 disponible</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistiques rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Nouveaux utilisateurs (7j)</span>
                  <span className="font-medium">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dons cette semaine</span>
                  <span className="font-medium">8,450€</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cours complétés</span>
                  <span className="font-medium">156</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sermons écoutés</span>
                  <span className="font-medium">892</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Taux d'engagement</span>
                  <span className="font-medium text-green-600">78%</span>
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
                  Nouvelle campagne
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <MapPin className="h-4 w-4 mr-2" />
                  Ajouter mosquée
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Publier cours
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Mic className="h-4 w-4 mr-2" />
                  Upload sermon
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="h-4 w-4 mr-2" />
                  Gérer horaires
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
