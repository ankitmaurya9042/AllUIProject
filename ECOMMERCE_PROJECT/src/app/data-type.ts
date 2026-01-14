export interface signUp{
    name:string,
    email:string,
    password:string
  }

  export interface login{
    email:string,
    password:string
  }
  
// ye Add-Product ke liye
  export interface product{
    id:number,
    name:string,
    price:string ,
    category:string ,
    color:string,
    description:string ,
    image:string ,
    quantity:undefined|number
  }