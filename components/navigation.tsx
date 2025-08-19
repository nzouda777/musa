"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Home, Heart, MapPin, BookOpen, Clock, Mic, Menu, User, Settings, LogOut, Shield, Crown } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"

const navigation = [
  { name: "Accueil", href: "/", icon: Home },
  { name: "Dons", href: "/dons", icon: Heart },
  { name: "Mosquées", href: "/mosquees", icon: MapPin },
  { name: "Cours", href: "/cours", icon: BookOpen },
  { name: "Prières", href: "/prieres", icon: Clock },
  { name: "Sermons", href: "/sermons", icon: Mic },
]

function getRoleIcon(role: string) {
  switch (role) {
    case "imam":
      return <Mic className="h-3 w-3" />
    case "admin":
      return <Shield className="h-3 w-3" />
    case "super_admin":
      return <Crown className="h-3 w-3" />
    default:
      return null
  }
}

function getRoleLabel(role: string) {
  switch (role) {
    case "imam":
      return "Imam"
    case "admin":
      return "Admin"
    case "super_admin":
      return "Super Admin"
    default:
      return "Utilisateur"
  }
}

function getRoleBadgeVariant(role: string) {
  switch (role) {
    case "imam":
      return "secondary"
    case "admin":
      return "default"
    case "super_admin":
      return "destructive"
    default:
      return "outline"
  }
}

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between mx-auto md:px-8 px-1.5">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">☪</span>
            </div>
            <span className="calligraphy-text text-xl text-primary">Communauté</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.href ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center space-x-4">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      {user.role !== "user" && (
                        <Badge variant={getRoleBadgeVariant(user.role)} className="text-xs">
                          {getRoleIcon(user.role)}
                          <span className="ml-1">{getRoleLabel(user.role)}</span>
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard">
                    <User className="mr-2 h-4 w-4" />
                    <span>Mon Profil</span>
                  </Link>
                </DropdownMenuItem>
                {(user.role === "admin" || user.role === "super_admin") && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Administration</span>
                    </Link>
                  </DropdownMenuItem>
                )}
                {user.role === "super_admin" && (
                  <DropdownMenuItem asChild>
                    <Link href="/super-admin">
                      <Crown className="mr-2 h-4 w-4" />
                      <span>Super Admin</span>
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Se déconnecter</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/auth/login">Se connecter</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/auth/register">S'inscrire</Link>
              </Button>
            </div>
          )}

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                {user && (
                  <>
                    <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <p className="text-sm font-medium">{user.name}</p>
                          {user.role !== "user" && (
                            <Badge variant={getRoleBadgeVariant(user.role)} className="text-xs">
                              {getRoleIcon(user.role)}
                              <span className="ml-1">{getRoleLabel(user.role)}</span>
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <hr />
                  </>
                )}

                {navigation.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-3 text-sm font-medium transition-colors hover:text-primary p-2 rounded-md",
                        pathname === item.href ? "text-white bg-primary/10" : "text-muted-foreground",
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}

                {user ? (
                  <>
                    <hr className="my-4" />
                    <Link
                      href="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center space-x-3 text-sm font-medium text-muted-foreground hover:text-primary p-2 rounded-md"
                    >
                      <User className="h-5 w-5" />
                      <span>Mon Profil</span>
                    </Link>
                    {(user.role === "admin" || user.role === "super_admin") && (
                      <Link
                        href="/admin"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center space-x-3 text-sm font-medium text-muted-foreground hover:text-primary p-2 rounded-md"
                      >
                        <Settings className="h-5 w-5" />
                        <span>Administration</span>
                      </Link>
                    )}
                    {user.role === "super_admin" && (
                      <Link
                        href="/super-admin"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center space-x-3 text-sm font-medium text-muted-foreground hover:text-primary p-2 rounded-md"
                      >
                        <Crown className="h-5 w-5" />
                        <span>Super Admin</span>
                      </Link>
                    )}
                    <Button
                      variant="ghost"
                      onClick={handleLogout}
                      className="flex items-center space-x-3 text-sm font-medium text-muted-foreground hover:text-primary p-2 rounded-md justify-start w-full"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>Se déconnecter</span>
                    </Button>
                  </>
                ) : (
                  <>
                    <hr className="my-4" />
                    <Link
                      href="/auth/login"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center space-x-3 text-sm font-medium text-muted-foreground hover:text-primary p-2 rounded-md"
                    >
                      <User className="h-5 w-5" />
                      <span>Se connecter</span>
                    </Link>
                    <Button asChild className="w-full">
                      <Link href="/auth/register" onClick={() => setIsOpen(false)}>
                        S'inscrire
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
