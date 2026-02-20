import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Shield, BarChart3, ArrowRight, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import MapView from "@/components/MapView";
import { MOCK_ISSUES } from "@/data/issues";
import heroImage from "@/assets/hero-city.jpg";

const stats = [
  { label: "Issues Reported", value: "2,847", icon: AlertTriangle, color: "text-warning" },
  { label: "In Progress", value: "342", icon: Clock, color: "text-info" },
  { label: "Resolved", value: "2,105", icon: CheckCircle2, color: "text-success" },
];

const features = [
  {
    icon: MapPin,
    title: "Pin Issues on Map",
    description: "Use GPS to precisely locate civic problems on an interactive map.",
  },
  {
    icon: Shield,
    title: "Track Resolution",
    description: "Follow your complaint from submission through resolution in real-time.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "View city-wide statistics and trending issues at a glance.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Smart city" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero opacity-85" />
        </div>

        <div className="relative container mx-auto px-4 py-24 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent-foreground"
            >
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              Smart Civic Reporting
            </motion.div>

            <h1 className="font-display text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">
              Your City,{" "}
              <span className="text-accent">Your Voice</span>
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80 md:text-xl">
              Report civic issues instantly, track their resolution, and help build a better community — all from one platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow" asChild>
                <Link to="/report">
                  Report an Issue <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link to="/dashboard">View Dashboard</Link>
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="glass rounded-xl p-5"
              >
                <div className="flex items-center gap-3">
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  <div>
                    <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-muted-foreground">
            Three simple steps to improve your neighborhood
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="rounded-xl border border-border bg-card p-6 text-center shadow-civic transition-all hover:shadow-civic-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Live Map */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <h2 className="font-display text-3xl font-bold text-foreground">Live Issue Map</h2>
          <p className="mt-2 text-muted-foreground">See reported issues across the city in real-time</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <MapView issues={MOCK_ISSUES} height="450px" />
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 CivicPulse — Smart Civic Issue Reporting System</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
