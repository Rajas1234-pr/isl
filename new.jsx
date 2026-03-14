

"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import {
  ArrowRight,
  Hand,
  Users,
  Zap,
  Shield,
  Globe,
  Play,
  Award,
  BookOpen,
  Mic,
  Video,
  Star,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  // ✅ One common function for both Start & Stop
  const handleCamera = (action: string) => {
    fetch(`http://localhost:5000/${action}_camera`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(`${action} response:`, data);
      })
      .catch((error) => {
        console.error(`Error during ${action}:`, error);
      });
  };
}

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b tricolor-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-isl.png"
              alt="JestSpeaks Logo"
              width={40}
              height={40}
              className="rounded-lg tricolor-shadow"
            />
            <span className="font-serif font-bold text-xl tricolor-text">
              JestSpeaks
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="#features"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Features
            </Link>
            <Link
              href="#demo"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Demo
            </Link>
            <Link
              href="/guide"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Guide
            </Link>
            <Link
              href="#about"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                size="sm"
                className="tricolor-border bg-transparent"
              >
                Login
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 tricolor-bg opacity-5"></div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="animate-fade-in-up">
            <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full border tricolor-border">
              <span className="text-primary font-medium">Proudly Made in India</span>
            </div>
            <h1 className="font-serif font-black text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-tight">
              Bridge Communication with <span className="tricolor-text animate-pulse">Indian Sign Language</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Revolutionary Machine Learning - driven detection and translation of Indian Sign Language gestures. Making communication
              accessible for everyone, everywhere.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* <Link href="/detector"> */}
                {/* <Button
              size="lg"
              className="tricolor-shadow-lg"
              onClick={startCameraAndDetection} >
                          Start Detection <ArrowRight className="ml-2 h-5 w-5" />
        </Button> */}


     <Button size="lg"  className="tricolor-shadow-lg"
          onClick={() => handleCamera("start")}
        >
           Start Detection
         </Button>

         <Button size="lg" className="tricolor-shadow-lg"
       onClick={() => handleCamera("stop")}
     >
          Stop Detection
           </Button>


      {/* New added code */}
              {/* </Link> */}
       {/* <Button 
            size="lg" 
        className="tricolor-shadow-lg"
             onClick={() => {
             fetch('http://localhost:5000/stop_camera', {
              method: 'GET',
               headers: { 'Content-Type': 'application/json' },
              })
            .then(response => response.json())
           .then(data => {
                     console.log('Camera stopped:', data);
          })
          .catch(error => {
              console.error('Error stopping camera:', error);
              });
             }}
              >
              Stop Detection
                </Button> */}
               {/* New added code */}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold tricolor-text">2.7M+</div>
              <p className="text-muted-foreground">Deaf & Hard of Hearing in India</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold tricolor-text">80.2%</div>
              <p className="text-muted-foreground">Detection Accuracy</p>
            </div>
      
            <div className="space-y-2">
              <div className="text-3xl font-bold tricolor-text">Real-time</div>
              <p className="text-muted-foreground">Translation Speed</p>
            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-4">
              Powerful Features for <span className="tricolor-text">Everyone</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced AI technology makes sign language detection accurate, fast, and accessible to all.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-lg transition-all duration-300 tricolor-border hover:tricolor-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 tricolor-shadow">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-xl mb-3">Real-time Detection</h3>
                <p className="text-muted-foreground">
                  Instant recognition and translation of ISL gestures with 80.2% accuracy using advanced computer
                  vision.
                </p>
              </CardContent>
            </Card>
           {/* 
            <Card className="p-6 hover:shadow-lg transition-all duration-300 tricolor-border hover:tricolor-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 tricolor-shadow">
                  <Hand className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif font-bold text-xl mb-3">500+ Gesture Library</h3>
                <p className="text-muted-foreground">
                  Comprehensive database of Indian Sign Language gestures with detailed explanations and cultural
                  context.
                </p>
              </CardContent>
            </Card> */}

            <Card className="p-6 hover:shadow-lg transition-all duration-300 tricolor-border hover:tricolor-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 tricolor-shadow">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif font-bold text-xl mb-3">Community Driven</h3>
                <p className="text-muted-foreground">
                  Built with input from the deaf and hard-of-hearing community to ensure authenticity and accuracy.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all duration-300 tricolor-border hover:tricolor-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 tricolor-shadow">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-xl mb-3">Privacy First</h3>
                <p className="text-muted-foreground">
                  Your video data is processed locally in your browser. No personal data is stored or transmitted.
                </p>
              </CardContent>
            </Card>
          <div className="col-span-1 md:col-span-3 flex justify-center">
            <Card className="p-6 hover:shadow-lg transition-all duration-300 tricolor-border hover:tricolor-shadow w-[750px]">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 tricolor-shadow">
                  <Globe className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif font-bold text-xl mb-3">Accessible Design</h3>
                <p className="text-muted-foreground">
                  Designed with accessibility in mind, featuring high contrast, clear typography, and intuitive
                  navigation.
                </p>
              </CardContent>
            </Card>
          </div>

            {/* <Card className="p-6 hover:shadow-lg transition-all duration-300 tricolor-border hover:tricolor-shadow">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 tricolor-shadow">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif font-bold text-xl mb-3">Award Winning</h3>
                <p className="text-muted-foreground">
                  Recognized by accessibility organizations and featured in national inclusion initiatives.
                </p>
              </CardContent>
            </Card> */}
              </div>
            </div>
          </section>

      <section id="demo" className="py-20 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-4">
              Experience <span className="tricolor-text">JestSpeaks</span> in Action
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how our AI technology transforms sign language communication in real-time.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 tricolor-shadow">
                  <Video className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg mb-2">Live Camera Detection</h3>
                  <p className="text-muted-foreground">
                    Point your camera and watch as JestSpeaks instantly recognizes and translates ISL gestures with
                    incredible accuracy.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 tricolor-shadow">
                  <BookOpen className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg mb-2">Interactive Learning</h3>
                  <p className="text-muted-foreground">
                    Learn ISL with our comprehensive gesture library, complete with visual guides and practice modes.
                  </p>
                </div>
              </div>

              {/* <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 tricolor-shadow">
                  <Mic className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg mb-2">Voice Integration</h3>
                  <p className="text-muted-foreground">
                    Seamlessly convert between sign language, text, and speech for complete communication accessibility.
                  </p>
                </div>
              </div> */}

              {/* <Link href="/detector"> */}
                {/* <Button
              size="lg"
              className="tricolor-shadow-lg"
              onClick={startCameraAndDetection} >
              Start Detection <ArrowRight className="ml-2 h-5 w-5" />
            </Button> */}
               <Button size="lg" className="tricolor-shadow-lg"
          onClick={() => handleCamera("start")} >
           Start Detection
          </Button>

              <Button size="lg" className="tricolor-shadow-lg"
         onClick={() => handleCamera("stop")}
          >
            Stop Detection
            </Button>


            {/* <Button  size="lg" className="tricolor-shadow-lg"
       onClick={() => {
          fetch('http://localhost:5000/stop_camera', {
            method: 'GET',
         headers: { 'Content-Type': 'application/json' },
         })
        .then(response => response.json())
         .then(data => {
          console.log('Camera stopped:', data);
         })
         .catch(error => {
          console.error('Error stopping camera:', error);
         });
              }}

             >  Stop Detection
            </Button> */}
              {/* </Link> */}
            </div>

            <div className="relative">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden tricolor-border tricolor-shadow-lg">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="text-center">
                    <Play className="h-16 w-16 text-primary mx-auto mb-4" />
                    <p className="text-lg font-medium">Interactive Demo</p>
                    <p className="text-muted-foreground">Click to experience real-time detection</p>
                  </div>
                </div>
              </div>
             </div>
            </div>
          </div>
            </section>

             {/* <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-4">
              Trusted by <span className="tricolor-text">Communities</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from educators, students, and accessibility advocates who are using JestSpeaks.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 tricolor-border tricolor-shadow">
              <CardContent className="p-0">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "JestSpeaks has revolutionized how we teach ISL in our school. The accuracy is incredible and students
                  love the interactive features."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Priya Sharma</p>
                    <p className="text-sm text-muted-foreground">Special Education Teacher</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 tricolor-border tricolor-shadow">
              <CardContent className="p-0">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "As a deaf student, JestSpeaks helps me communicate with my hearing classmates effortlessly. It's a
                  game-changer!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Hand className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="font-medium">Arjun Patel</p>
                    <p className="text-sm text-muted-foreground">University Student</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 tricolor-border tricolor-shadow">
              <CardContent className="p-0">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "The privacy-first approach and local processing make this perfect for our accessibility programs.
                  Highly recommended!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <Shield className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Dr. Meera Gupta</p>
                    <p className="text-sm text-muted-foreground">Accessibility Researcher</p>
                  </div>
                </div>
              </CardContent>
            </Card>
               </div>
           </div>
          </section> */}

            {/* About Section */}
              <section id="about" className="py-20 px-4 bg-muted/20">
             <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-6">
            Empowering Communication Through <span className="tricolor-text">Technology</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            JestSpeaks was created by Team HackXpress with a mission to break down communication barriers and make
            Indian Sign Language more accessible to everyone. Our Machine Learning – driven platform helps bridge the gap between the
            hearing and deaf communities, fostering better understanding and inclusion across India.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center gap-3 justify-center">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span className="text-muted-foreground">Inclusive Technology</span>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <CheckCircle className="h-5 w-5 text-secondary" />
              <span className="text-muted-foreground">Cultural Authenticity</span>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span className="text-muted-foreground">Privacy Protection</span>
            </div>
          </div>

          <div className="flex justify-center">
            {/* <Link href="/detector"> */}
            {/* old start button */}
              {/* <Button size="lg" className="tricolor-shadow-lg"
               onClick={startCameraAndDetection} >
                          Start Detection <ArrowRight className="ml-2 h-5 w-5" />
             </Button> */}
              {/* old start button */}
            {/* </Link> */}
            {/* NEW START/STOP BUTTON*/}

           <Button size="lg"  className="tricolor-shadow-lg"
                onClick={() => handleCamera("start")}
             >
                  Start Detection
              </Button>

          <Button size="lg" className="tricolor-shadow-lg"
            onClick={() => handleCamera("stop")}
           >
               Stop Detection
           </Button>

                {/* NEW START/STOP BUTTON*/}

            {/* old stop button */}
            {/* <Button size="lg"  className="tricolor-shadow-lg"
          onClick={() => {
               fetch('http://localhost:5000/stop_camera', {
              method: 'GET',
              headers: { 'Content-Type': 'application/json' },
          })
         .then(response => response.json())
           .then(data => {
           console.log('Camera stopped:', data);   })
          .catch(error => {
           console.error('Error stopping camera:', error);
           });
             }}   >
            Stop Detection
            </Button> */}
             {/* old stop button */}

                 </div>
                </section>

      {/* ... keep rest of your sections exactly the same ... */}

      {/* Footer */}
      <footer className="py-12 px-4 border-t tricolor-border">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <Image
                src="/logo-isl.png"
                alt="JestSpeaks Logo"
                width={50}
                height={50}
                className="rounded-lg tricolor-shadow"
              />
              <span className="font-serif font-bold text-lg tricolor-text">
                JestSpeaks
              </span>
            </div>
            <p className="text-muted-foreground text-center md:text-right">
              © 2025 JestSpeaks — Team HackXpress. Making communication
              accessible for all.
            </p>
          </div>
        </div>
      </footer>
    </div>
    );
  );
}
