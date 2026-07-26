import {
  MessageCircle, Activity, Palette, Puzzle, HeartHandshake, Users, Star, Brain,
  Sun, Moon, Utensils, Blocks, BookOpen, Droplets, Sparkles, Trees, FileText,
  Home, CalendarClock, MessageSquareHeart, Award, Plus, ChevronRight, ChevronLeft,
  Baby, Heart, Smile, Meh, Frown, Laugh, Angry, Clock, Ruler, Weight, Globe,
  ArrowRight, Check, CircleCheck, Bell, Search, Settings, LineChart, Camera, X,
  HelpCircle, Compass, Pencil,
  type LucideIcon, type LucideProps,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  MessageCircle, Activity, Palette, Puzzle, HeartHandshake, Users, Star, Brain,
  Sun, Moon, Utensils, Blocks, BookOpen, Droplets, Sparkles, Trees, FileText,
  Home, CalendarClock, MessageSquareHeart, Award, Plus, ChevronRight, ChevronLeft,
  Baby, Heart, Smile, Meh, Frown, Laugh, Angry, Clock, Ruler, Weight, Globe,
  ArrowRight, Check, CircleCheck, Bell, Search, Settings, LineChart, Camera, X,
  HelpCircle, Compass, Pencil,
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = MAP[name] ?? Sparkles;
  return <C {...props} />;
}
