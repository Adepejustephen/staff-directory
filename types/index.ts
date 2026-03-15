export interface Employee {
    id: string;
    name: string;
    country: string;
    state: string;
    city?: string;
    address: string;
    role: string;
    department: string;
    gradeLevel?: string;
    email?: string;
    phone?: string;
    createdAt: string;
}

export interface GradeLevel {
    id: string;
    name: string;
    description?: string;
    createdAt: string;
}

export interface City {
    name: string;
    country: string;
    subcountry: string;
    geonameid: number;
}

export interface User {
    email: string;
    name: string;
}
