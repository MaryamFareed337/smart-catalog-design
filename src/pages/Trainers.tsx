import { useState } from "react";
import { Header } from "@/components/layout/Header";
import TrainerCard from "@/components/ui/TrainerCard";
import TrainerProfile from "@/components/ui/TrainerProfile";
import { Users } from "lucide-react";

const trainers = [
  {
    id: 1,
    name: "Dr. Muhammad Ahmad",
    title: "Senior Research Scholar & Consultant",
    department: "Da'wah Academy, International Islamic University",
    email: "dr.ahmad@iiu.edu.pk",
    phone: "+92-300-1234567",
    specializations: [
      "Interfaith Dialogue",
      "Children's Literature",
      "Islamic Studies",
      "Quranic Research",
      "Editorial Work",
    ],
  },
  {
    id: 2,
    name: "Prof. Fatima Zahra",
    title: "Associate Professor",
    department: "Faculty of Islamic Studies",
    email: "f.zahra@iiu.edu.pk",
    phone: "+92-321-9876543",
    specializations: [
      "Islamic Jurisprudence",
      "Women Studies",
      "Arabic Language",
    ],
  },
  {
    id: 3,
    name: "Dr. Abdullah Khan",
    title: "Research Director",
    department: "Islamic Research Institute",
    email: "a.khan@iri.edu.pk",
    phone: "+92-333-5551234",
    specializations: [
      "Hadith Sciences",
      "Comparative Religion",
      "Academic Writing",
    ],
  },
];

const Trainers = () => {
  const [selectedTrainer, setSelectedTrainer] = useState<number | null>(null);

  if (selectedTrainer !== null) {
    return <TrainerProfile onBack={() => setSelectedTrainer(null)} />;
  }

  return (
    <div className="min-h-screen bg-library-cream">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-library-navy/10">
              <Users className="w-6 h-6 text-library-navy" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-library-navy">
              Consultancy Trainers
            </h1>
          </div>
          <p className="text-muted-foreground ml-12">
            Meet our distinguished panel of expert trainers and consultants
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {trainers.map((trainer) => (
            <TrainerCard
              key={trainer.id}
              name={trainer.name}
              title={trainer.title}
              department={trainer.department}
              email={trainer.email}
              phone={trainer.phone}
              specializations={trainer.specializations}
              onClick={() => setSelectedTrainer(trainer.id)}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Trainers;
