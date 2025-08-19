"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Bell, Settings } from "lucide-react"
import { mockPrayerTimes } from "@/lib/mock-data"
import Link from "next/link"

export function PrayerTimesWidget() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string } | null>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    // Calculate next prayer
    const now = new Date()
    const currentTimeStr = now.toTimeString().slice(0, 5)

    const prayers = [
      { name: "Fajr", time: mockPrayerTimes.fajr },
      { name: "Dhuhr", time: mockPrayerTimes.dhuhr },
      { name: "Asr", time: mockPrayerTimes.asr },
      { name: "Maghrib", time: mockPrayerTimes.maghrib },
      { name: "Isha", time: mockPrayerTimes.isha },
    ]

    const next = prayers.find((prayer) => prayer.time > currentTimeStr) || prayers[0]
    setNextPrayer(next)
  }, [currentTime])

  const prayerNames = {
    fajr: "Fajr",
    sunrise: "Lever du soleil",
    dhuhr: "Dhuhr",
    asr: "Asr",
    maghrib: "Maghrib",
    isha: "Isha",
  }

  return (
    <Card className="prayer-time-glow">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-primary" />
            <span className="calligraphy-text">Horaires de Prière</span>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/prieres">
              <Settings className="h-4 w-4" />
            </Link>
          </Button>
        </CardTitle>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{mockPrayerTimes.location}</span>
          <Badge variant="secondary" className="ml-2">
            {mockPrayerTimes.date}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {nextPrayer && (
          <div className="bg-primary/10 rounded-lg p-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Prochaine prière :</span>
              <Badge className="bg-primary text-primary-foreground">
                {nextPrayer.name} - {nextPrayer.time}
              </Badge>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          {Object.entries(mockPrayerTimes).map(([key, time]) => {
            if (key === "date" || key === "location") return null

            return (
              <div key={key} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                <span className="text-sm font-medium">{prayerNames[key as keyof typeof prayerNames]}</span>
                <span className="text-sm font-mono">{time}</span>
              </div>
            )
          })}
        </div>

        <div className="flex space-x-2 pt-2">
          <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
            <Link href="/prieres">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </Link>
          </Button>
          <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
            <Link href="/prieres">
              <MapPin className="h-4 w-4 mr-2" />
              Ma Position
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
