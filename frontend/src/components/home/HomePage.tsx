import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import ServicesSection from "./ServicesSection";
import DoctorsSection, { type Doctor } from "./DoctorsSection";
import HowItWorksSection from "./HowItWorksSection";
import AboutSection from "./AboutSection";
import AppointmentCTA from "./AppointmentCTA";

type Props = {
    doctors?: Doctor[];
    onAppointmentClick?: () => void;
    onDoctorsClick?: () => void;
    onDoctorClick?: (doctor: Doctor) => void;
    onServiceClick?: (service: string) => void;
};

export default function HomePage({
    doctors,
    onAppointmentClick,
    onDoctorsClick,
    onDoctorClick,
    onServiceClick,
}: Props) {
    return (
        <main>
            <HeroSection
                onAppointmentClick={onAppointmentClick}
                onDoctorsClick={onDoctorsClick}
            />

            <StatsSection />

            <ServicesSection
                onServiceClick={onServiceClick}
            />

            <DoctorsSection
                doctors={doctors}
                onDoctorClick={onDoctorClick}
                onAllDoctorsClick={onDoctorsClick}
            />

            <HowItWorksSection />

            <AboutSection />

            <AppointmentCTA
                onClick={onAppointmentClick}
            />
        </main>
    );
}
