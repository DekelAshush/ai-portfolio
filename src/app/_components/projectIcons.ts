import {
  Binary,
  Bot,
  Briefcase,
  Building2,
  CalendarDays,
  CloudSun,
  Cpu,
  Gamepad2,
  Grid3x3,
  Hotel,
  Lock,
  ScanFace,
  Sparkles,
  Type,
  Wallet,
  CircleHelp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ProjectIconId } from "@/types/project";

export const PROJECT_ICONS: Record<ProjectIconId, LucideIcon> = {
  playstre: Gamepad2,
  aiJobAssistant: Briefcase,
  weather: CloudSun,
  faceRecognition: ScanFace,
  soulDigits: Sparkles,
  moreApartments: Building2,
  roboFriends: Bot,
  hotel48: Hotel,
  pazExpense: Wallet,
  encSocket: Lock,
  assemblyMips: Cpu,
  ticTacToe: Grid3x3,
  calendarApp: CalendarDays,
  triviaGame: CircleHelp,
  hangman: Type,
  assemblerDemo: Binary,
};
