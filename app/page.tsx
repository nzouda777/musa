'use client'
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { PrayerTimesWidget } from "@/components/prayer-times-widget"
import { Heart, MapPin, BookOpen, Mic, Users, TrendingUp, Star, Calendar } from "lucide-react"
import { mockDonations, mockCourses, mockSermons, mockEvents } from "@/lib/mock-data"

export default function HomePage() {
  const featuredDonation = mockDonations.slice(0, 2)
  const featuredCourses = mockCourses.slice(0, 2)
  const latestSermon = mockSermons.slice(0, 2)
  const upcomingEvents = mockEvents.slice(0, 2)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 islamic-pattern">
        <div className="container mx-auto text-center">
          <h1 className="calligraphy-text text-4xl md:text-6xl font-bold text-primary mb-6">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Bienvenue dans votre Communauté Musulmane
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Découvrez une plateforme complète pour renforcer votre foi, soutenir votre communauté et approfondir vos
            connaissances islamiques.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
              <Link href="/dons">
                <Heart className="mr-2 h-5 w-5" />
                Faire un Don
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/mosquees">
                <MapPin className="mr-2 h-5 w-5" />
                Trouver une Mosquée
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 md:space-y-12 space-y-6">
            {/* Featured Donation */}
            <section className="mt-12 md:mt-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Don en Vedette</h2>
                <Button variant="ghost" asChild>
                  <Link href="/dons">Voir tous les dons</Link>
                </Button>
              </div>
              <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
                {featuredDonation.map((featuredDonation) => (
                  <Card key={featuredDonation.id} className="overflow-hidden !py-0">
                    <div className="aspect-video bg-muted relative">
                      <img
                        src={featuredDonation.image || "/placeholder.svg"}
                        alt={featuredDonation.title}
                        className="w-full h-72 object-cover"
                      />
                      <Badge className="absolute top-4 left-4 bg-primary">{featuredDonation.category}</Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-xl">{featuredDonation.title}</CardTitle>
                      <CardDescription>{featuredDonation.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4 ">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Collecté</span>
                            <span>
                              {featuredDonation.currentAmount.toLocaleString("fr-FR")} € /{" "}
                              {featuredDonation.targetAmount.toLocaleString("fr-FR")} €
                            </span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full transition-all duration-300"
                              style={{
                                width: `${(featuredDonation.currentAmount / featuredDonation.targetAmount) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                        <div className="flex items-center justify-between py-6">
                          <div className="flex items-start  space-x-4 text-sm text-muted-foreground flex-col">
                            <span className="flex items-center ">
                              <Users className="h-4 w-4 mr-1" />
                              {featuredDonation.donorsCount} donateurs
                            </span>
                            <span className="flex items-center ">
                              <TrendingUp className="h-4 w-4 mr-1" />
                              {Math.round((featuredDonation.currentAmount / featuredDonation.targetAmount) * 100)}%
                            </span>
                          </div>
                          <Button asChild>
                            <Link href={`/dons/${featuredDonation.id}`}>Donner Maintenant</Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Featured Courses */}
            <section className="mt-12 md:mt-1">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Cours Populaires</h2>
                <Button variant="ghost" asChild>
                  <Link href="/cours">Voir tous les cours</Link>
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {featuredCourses.map((course) => (
                  <Card key={course.id} className="overflow-hidden !p-0">
                    <div className="aspect-video bg-muted">
                      <img
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        className="w-full h-72 object-cover"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary">{course.category}</Badge>
                        <Badge variant="outline">{course.level}</Badge>
                      </div>
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                      <CardDescription>{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between pb-6">
                        <div className="text-sm text-muted-foreground">
                          <p>Par {course.instructor}</p>
                          <p className="flex items-center mt-1">
                            <Users className="h-4 w-4 mr-1" />
                            {course.studentsCount} étudiants
                          </p>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={`/cours/${course.id}`}>
                            <BookOpen className="h-4 w-4 mr-2" />
                            Commencer
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Latest Sermon */}
            <section className="mt-12 md:mt-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Dernier Sermon</h2>
                <Button variant="ghost" asChild>
                  <Link href="/sermons">Voir tous les sermons</Link>
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {latestSermon.map((latestSermon) => (
                  <Card key={latestSermon.id} className="overflow-hidden !p-0">
                    <div className="aspect-video bg-muted">
                      <img
                        src={latestSermon.image || "/placeholder.svg"}
                        alt={latestSermon.title}
                        className="w-full h-72 object-cover"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Badge>{latestSermon.category}</Badge>
                        <span className="text-sm text-muted-foreground">{latestSermon.duration}</span>
                      </div>
                      <CardTitle className="text-xl">{latestSermon.title}</CardTitle>
                      <CardDescription>{latestSermon.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-start justify-between pb-6 md:flex-row flex-col">
                        <div className="text-sm text-muted-foreground">
                          <p>Par {latestSermon.imam}</p>
                          <p className="flex items-center gap-1">
                            <div>🕌</div> {latestSermon.mosque} • {latestSermon.date}
                          </p>
                        </div>
                        <div className="flex gap-1.5 mt-1.5">
                          <Button size="sm" variant="outline" asChild>
                            <Link href={`/sermons/${latestSermon.id}`}>
                              <Mic className="h-4 w-4 mr-2" />
                              Écouter
                            </Link>
                          </Button>
                          <Button size="sm" asChild>
                            <Link href={`/sermons/${latestSermon.id}`}>Lire</Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

            </section>
          </div>

          {/* Sidebar */}
          <div className="md:space-y-8 space-y-12">
            {/* Prayer Times Widget */}
            <PrayerTimesWidget />

            {/* Upcoming Events */}
            <Card className="md:mt-0 mt-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>Événements à Venir</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="border-l-4 border-primary pl-4">
                    <h4 className="font-medium">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
                      <span>{event.date}</span>
                      <span>•</span>
                      <span>{event.time}</span>
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                  Voir tous les événements
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="md:mt-0 mt-8"> 
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-primary" />
                  <span>Notre Communauté</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">1,250</div>
                    <div className="text-sm text-muted-foreground">Membres</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">45</div>
                    <div className="text-sm text-muted-foreground">Mosquées</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">120</div>
                    <div className="text-sm text-muted-foreground">Cours</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">€890K</div>
                    <div className="text-sm text-muted-foreground">Collectés</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
