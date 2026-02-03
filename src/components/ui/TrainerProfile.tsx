import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Mail,
  Phone,
  Smartphone,
  MapPin,
  Award,
  BookOpen,
  GraduationCap,
  Globe,
  FileText,
  Edit3,
  Languages,
  ArrowLeft,
  Calendar,
} from "lucide-react";

interface TrainerProfileProps {
  onBack: () => void;
}

const TrainerProfile = ({ onBack }: TrainerProfileProps) => {
  const trainer = {
    name: "Dr. Muhammad Ahmad",
    title: "Senior Research Scholar & Consultant",
    department: "Da'wah Academy, International Islamic University",
    phone: "+92-51-9019811",
    cell: "+92-300-1234567",
    email: "dr.ahmad@iiu.edu.pk",
    location: "Islamabad, Pakistan",
  };

  const conferences = [
    "Attended and participated in sessions at Georgetown University, Washington DC and William & Mary University, Virginia (3 weeks program)",
    "Fifth International Children and Youth Literature Symposium 2018, Istanbul, Turkey - Paper: 'Development of Literature for Children and Youth Impact and Role of Hakim Muhammad Saeed's Work'",
    "VI International Children and Youth Literature Symposium 2019, Baku, Azerbaijan - Paper: 'Human-Nature Relationship and Environmental Awareness in Children's Poetic Works: Pakistani Perspective'",
    "International Qur'an Conference 2008, Islamia University Bahawalpur - Paper: 'Translations of Quran in Brahui Language: An Analysis'",
    "International Sirah Conference 2011, Islamic Research Institute IIU Islamabad",
    "National Conference 2014, Da'wah Academy IIU Islamabad - Paper: 'Prophetic Methodology of Interfaith Dialogue with People of the Book'",
    "International Conference 2017, International Islamic University Islamabad",
    "International Conference 2018, International Islamic University Islamabad",
  ];

  const publications = [
    { title: "'Muslim Response to the Christian Initiative of Interfaith Dialogue'", journal: "Hamdard Islamicus Vol XXXIII, No 2, (2010)", publisher: "Hamdard Foundation, Karachi" },
    { title: "'Parent Child Relations: A Strong Bond for Society in Islamic Perspective'", journal: "Majallah-yi ta'lim o Tahqiq, Vol 2, Issue 4, (2020)", publisher: "Centre for Educational Research, Islamabad" },
    { title: "'The Religious Minorities of Pakistan, Jinnah's Vision and Islamization'", journal: "Ma'arif Research Journal, Vol 12, (2016)", publisher: "Islamic Research Academy, Karachi" },
    { title: "'The Prophetic Approach and Methodology Towards Cultural and Civilizational Impact on Education'", journal: "Islamic Sciences, Research Journal Vol. 3, (2020)", publisher: "Karachi" },
    { title: "'Elements of Mystic Tendency in Abdul Aziz Al-Maqâlih's Personality'", journal: "Islamabad Islamicus Research Journal, Vol 4, No1, (2021)", publisher: "Islamabad" },
    { title: "'Religious Minorities, their Status in Pakistan with Reference to Teachings of Islam and Constitution'", journal: "AL-AʿJĀZ Research Journal Vol 5, No 2, (2021)", publisher: "Sindh" },
  ];

  const researchProjects = [
    "A Muslim Study of the Origins of the Christian Church – Book Report",
    "Religious and Social Life of Ancient Egypt",
    "Study of Religion: History and Development",
    "Hindutva and the Rise of Contemporary Hindu Nationalism (with reference to Muslims of India)",
    "Islam and Buddhism: Encounter and Interfaith Dialogue",
  ];

  const editingWork = [
    "Edited and Compiled 25 Books for Primary Group, Da'wah Academy",
    "Edited and Compiled 27 Books for Middle Group, Da'wah Academy",
    "Edited and Compiled 27 Books for Secondary Group, Da'wah Academy",
    'Editor "Guldasta" (Anthology of Children Magazines) 1997-1999',
    'Editor "Phool-aur-Titlian" (Anthology of Children Magazines)',
    "Co-Editor: Critical Analysis of Children Magazines of Pakistan (1999)",
    "Co-Editor: Critical Analysis of Television Programs for Children by PTV (2001)",
  ];

  const books = [
    '"Brahui Zaban main Islami Adab" - A research-based book',
    "16 Quranic Stories for Children",
    "7 Stories for Children on Basic Ethics of Life (for teenage girls)",
    "16 Stories on The Sirah of The Prophet (PBUH)",
    "12 Stories about the Companions of the Prophet (PBUH)",
    '"Khiltee Kalian Mehakte Phool" - Book for Children',
    '"Tabbasum e Nabavi"',
    "12+ articles in Urdu Magazine Da'wah Islamabad",
  ];

  const awards = [
    { year: "2004", title: "Second Prize - Story Writing Competition for Children", org: "National Book Foundation Pakistan" },
    { year: "2007-08", title: "First Prize - Story Writing Competition for Teenage Girls", org: "National Book Foundation Pakistan" },
    { year: "2008-09", title: "Second Prize (Rs 20,000) - Story Writing Competition for Children", org: "National Book Foundation Pakistan" },
  ];

  const languages = ["English", "Urdu", "Arabic", "Sindhi", "Punjabi", "Brahui"];
  const countriesVisited = ["USA", "Turkey", "Bahrain", "KSA", "Azerbaijan"];

  return (
    <div className="min-h-screen bg-library-cream">
      {/* Header */}
      <div className="bg-library-navy text-white py-8">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            className="text-white/80 hover:text-white hover:bg-white/10 mb-4"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Trainers
          </Button>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Profile Image */}
            <div className="w-32 h-32 rounded-full bg-library-gold/20 border-4 border-library-gold flex items-center justify-center flex-shrink-0">
              <span className="text-4xl font-serif font-bold text-library-gold">
                MA
              </span>
            </div>

            {/* Basic Info */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-serif font-bold">{trainer.name}</h1>
              <p className="text-library-gold text-lg mt-1">{trainer.title}</p>
              <p className="text-white/70 flex items-center gap-2 mt-2">
                <MapPin className="w-4 h-4" />
                {trainer.department}
              </p>

              {/* Contact Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3">
                  <Phone className="w-5 h-5 text-library-gold" />
                  <div>
                    <p className="text-xs text-white/50">Phone</p>
                    <p className="text-sm">{trainer.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3">
                  <Smartphone className="w-5 h-5 text-library-gold" />
                  <div>
                    <p className="text-xs text-white/50">Cell</p>
                    <p className="text-sm">{trainer.cell}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3">
                  <Mail className="w-5 h-5 text-library-gold" />
                  <div>
                    <p className="text-xs text-white/50">Email</p>
                    <p className="text-sm">{trainer.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Conferences & Presentations */}
            <Card className="border-library-gold/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-library-navy font-serif">
                  <GraduationCap className="w-5 h-5 text-library-gold" />
                  Conferences & Presentations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {conferences.map((conf, index) => (
                    <li key={index} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-library-gold mt-2 flex-shrink-0" />
                      <span>{conf}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Research Publications */}
            <Card className="border-library-gold/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-library-navy font-serif">
                  <FileText className="w-5 h-5 text-library-gold" />
                  Research Publications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {publications.map((pub, index) => (
                    <div key={index} className="border-l-2 border-library-gold/30 pl-4 py-1">
                      <p className="font-medium text-library-navy text-sm">{pub.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{pub.journal}</p>
                      <p className="text-xs text-library-gold">{pub.publisher}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Research Projects */}
            <Card className="border-library-gold/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-library-navy font-serif">
                  <BookOpen className="w-5 h-5 text-library-gold" />
                  Research Projects (Unpublished)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {researchProjects.map((project, index) => (
                    <li key={index} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-library-navy/30 mt-2 flex-shrink-0" />
                      <span>{project}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Editing Work */}
            <Card className="border-library-gold/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-library-navy font-serif">
                  <Edit3 className="w-5 h-5 text-library-gold" />
                  Editorial Work
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {editingWork.map((work, index) => (
                    <li key={index} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-library-gold mt-2 flex-shrink-0" />
                      <span>{work}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Published Books */}
            <Card className="border-library-gold/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-library-navy font-serif">
                  <BookOpen className="w-5 h-5 text-library-gold" />
                  Published Works & Books
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {books.map((book, index) => (
                    <div key={index} className="flex gap-3 text-sm text-muted-foreground bg-library-cream/50 rounded-lg p-3">
                      <BookOpen className="w-4 h-4 text-library-gold flex-shrink-0 mt-0.5" />
                      <span>{book}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Awards */}
            <Card className="border-library-gold/20 bg-gradient-to-br from-library-gold/5 to-transparent">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-library-navy font-serif">
                  <Award className="w-5 h-5 text-library-gold" />
                  Awards & Recognition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {awards.map((award, index) => (
                    <div key={index} className="relative pl-4 border-l-2 border-library-gold">
                      <Badge className="bg-library-gold text-library-navy text-xs mb-1">
                        {award.year}
                      </Badge>
                      <p className="font-medium text-library-navy text-sm">{award.title}</p>
                      <p className="text-xs text-muted-foreground">{award.org}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="border-library-gold/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-library-navy font-serif text-base">
                  Computer Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Fair command on MS Office and Inpage with all major software for Word-processing, Spreadsheet, and Presentation.
                </p>
                <Separator className="my-3" />
                <p className="text-sm font-medium text-library-navy">Translation</p>
                <p className="text-sm text-muted-foreground mt-1">
                  English ↔ Urdu
                </p>
              </CardContent>
            </Card>

            {/* Languages */}
            <Card className="border-library-gold/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-library-navy font-serif text-base">
                  <Languages className="w-5 h-5 text-library-gold" />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="border-library-navy/20 text-library-navy"
                    >
                      {lang}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Countries Visited */}
            <Card className="border-library-gold/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-library-navy font-serif text-base">
                  <Globe className="w-5 h-5 text-library-gold" />
                  Countries Visited
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {countriesVisited.map((country, index) => (
                    <Badge
                      key={index}
                      className="bg-library-navy/10 text-library-navy border-0"
                    >
                      {country}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainerProfile;
