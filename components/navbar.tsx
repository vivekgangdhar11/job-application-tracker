import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";


export default function Navbar() {

  return (
    <nav className="border-b bg-white border-gray-200">
      <div className="px-4 mx-auto container flex h-16 items-center justify-between ">
        <Link href="/" className="flex items-center gap-2 font-semibold text-xl text-primary">
          <Briefcase/>
          Job Tracker
        </Link>
      
      <div className="flex items-center gap-4">
        <Link href="/sign-in">
        <Button variant="ghost" className="text-gray-700 hover:text-black">
          Log in
        </Button>
        </Link>
        <Link href="/sign-up">
        <Button className="bg-primary hover:bg-primary/80">
          Start for free
        </Button>
        </Link>
      </div>
      </div>
    </nav>
  )
}