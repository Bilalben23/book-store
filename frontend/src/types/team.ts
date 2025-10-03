export interface SocialLinks {
    facebook?: string;
    twitter?: string
}


export interface TeamMember {
    name: string;
    role: string;
    bio: string;
    social: SocialLinks;
    img: string;
}