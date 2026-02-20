import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Upload, Send, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import MapView from "@/components/MapView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES } from "@/data/issues";
import { useToast } from "@/hooks/use-toast";

const ReportIssue = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [detectingLocation, setDetectingLocation] = useState(false);

  const handleDetectLocation = () => {
    setDetectingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setDetectingLocation(false);
          toast({ title: "Location detected!", description: "Your GPS location has been captured." });
        },
        () => {
          setDetectingLocation(false);
          toast({ title: "Location failed", description: "Using default location. Click on the map to set manually.", variant: "destructive" });
          setLocation({ lat: 28.6139, lng: 77.209 });
        }
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({ title: "Issue Reported!", description: "Your civic issue has been submitted successfully." });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto flex flex-col items-center justify-center px-4 py-24">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="flex h-24 w-24 items-center justify-center rounded-full bg-success/10"
          >
            <CheckCircle2 className="h-12 w-12 text-success" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 font-display text-2xl font-bold text-foreground"
          >
            Issue Submitted Successfully!
          </motion.h2>
          <p className="mt-2 text-muted-foreground">We'll keep you updated on the progress.</p>
          <Button className="mt-6" onClick={() => setSubmitted(false)}>Report Another Issue</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground">Report a Civic Issue</h1>
          <p className="mt-2 text-muted-foreground">Help improve your community by reporting problems</p>
        </motion.div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-civic"
          >
            <div>
              <Label htmlFor="title">Issue Title</Label>
              <Input id="title" placeholder="e.g. Broken street light on Oak Ave" required className="mt-1.5" />
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Select required>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Describe the issue in detail..." required rows={4} className="mt-1.5" />
            </div>

            <div>
              <Label>Photo Evidence</Label>
              <div className="mt-1.5 flex items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 p-8 transition-colors hover:border-primary/30">
                <div className="text-center">
                  <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">Click or drag to upload image</p>
                </div>
              </div>
            </div>

            <div>
              <Label>Location</Label>
              <div className="mt-1.5 flex gap-2">
                <Button type="button" variant="outline" onClick={handleDetectLocation} disabled={detectingLocation}>
                  <MapPin className="mr-2 h-4 w-4" />
                  {detectingLocation ? "Detecting..." : "Use My Location"}
                </Button>
                {location && (
                  <span className="flex items-center text-sm text-success">
                    <CheckCircle2 className="mr-1 h-4 w-4" /> Location set
                  </span>
                )}
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full">
              <Send className="mr-2 h-4 w-4" /> Submit Report
            </Button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <div className="rounded-xl border border-border bg-card p-4 shadow-civic">
              <h3 className="mb-3 font-display font-semibold text-foreground">📍 Click on map to set location</h3>
              <MapView
                issues={[]}
                height="400px"
                selectable
                onLocationSelect={(lat, lng) => setLocation({ lat, lng })}
                center={location ? [location.lat, location.lng] : undefined}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ReportIssue;
