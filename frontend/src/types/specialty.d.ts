export interface Specialty {
    _id: string;
    name: string;
    description: string;
}

export interface SpecialtyFormData {
    name: string;
    description: string;
}

export interface Specialties {
    message: string;
    specialties: Specialty[];
}