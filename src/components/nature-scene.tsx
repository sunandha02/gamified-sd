@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 180 50% 95%;
    --foreground: 180 20% 15%;
    --card: 180 50% 95%;
    --card-foreground: 180 20% 15%;
    --popover: 180 50% 95%;
    --popover-foreground: 180 20% 15%;
    --primary: 175 60% 45%;
    --primary-foreground: 180 50% 95%;
    --secondary: 180 20% 90%;
    --secondary-foreground: 180 20% 25%;
    --muted: 180 20% 90%;
    --muted-foreground: 180 20% 45%;
    --accent: 170 80% 60%;
    --accent-foreground: 180 20% 15%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 100%;
    --border: 180 20% 85%;
    --input: 180 20% 85%;
    --ring: 175 60% 45%;
    --chart-1: 12 76% 61%;
    --chart-2: 173 58% 39%;
    --chart-3: 197 37% 24%;
    --chart-4: 43 74% 66%;
    --chart-5: 27 87% 67%;
    --radius: 0.5rem;
  }
  .dark {
    --background: 180 20% 10%;
    --foreground: 180 20% 95%;
    --card: 180 20% 10%;
    --card-foreground: 180 20% 95%;
    --popover: 180 20% 10%;
    --popover-foreground: 180 20% 95%;
    --primary: 175 60% 45%;
    --primary-foreground: 180 50% 95%;
    --secondary: 180 20% 15%;
    --secondary-foreground: 180 20% 85%;
    --muted: 180 20% 15%;
    --muted-foreground: 180 20% 55%;
    --accent: 170 80% 60%;
    --accent-foreground: 180 20% 15%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 100%;
    --border: 180 20% 25%;
    --input: 180 20% 25%;
    --ring: 175 60% 45%;
    --chart-1: 220 70% 50%;
    --chart-2: 160 60% 45%;
    --chart-3: 30 80% 55%;
    --chart-4: 280 65% 60%;
    --chart-5: 340 75% 55%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

@keyframes gradient-animation {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes float {
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-30px) rotate(10deg); }
  100% { transform: translateY(0px) rotate(0deg); }
}

@keyframes sway {
  0% { transform: rotate(5deg); }
  100% { transform: rotate(-5deg); }
}

@keyframes rise {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0.8;
  }
  100% {
    transform: translateY(-100vh) scale(0.5);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sway-animation, .float-animation, .rising-particle {
    animation: none;
  }
}

.decorative-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
  z-index: 10;
}

.sway-animation {
  animation: sway cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate;
  transform-origin: top center;
}

.float-animation {
  position: absolute;
  animation: float ease-in-out infinite;
  filter: drop-shadow(0 5px 15px rgba(0, 0, 0, 0.1));
}

.shape {
  position: absolute;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  animation: float 20s ease-in-out infinite;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.2), 0 0 40px rgba(255, 255, 255, 0.1);
}

.shape1 { width: 100px; height: 100px; top: 10%; left: 10%; animation-delay: 0s; }
.shape2 { width: 150px; height: 150px; top: 20%; right: 15%; animation-delay: 4s; }
.shape3 { width: 80px; height: 80px; bottom: 15%; left: 20%; animation-delay: 8s; }
.shape4 { width: 120px; height: 120px; bottom: 25%; right: 25%; animation-delay: 12s; }

.rising-particle {
  position: absolute;
  bottom: -10px;
  border-radius: 50%;
  background-color: rgba(255, 255, 224, 0.5);
  box-shadow: 0 0 8px rgba(255, 255, 224, 0.8), 0 0 12px rgba(255, 255, 224, 0.5);
  animation-name: rise;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  filter: blur(1px);
}