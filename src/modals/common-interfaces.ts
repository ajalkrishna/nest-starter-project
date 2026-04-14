export interface IRegistrationRequest{
    username: string;
    password: string;
    email: string
    about?:string
}

export interface ILoginRequest{
    username: string;
    password: string;
}