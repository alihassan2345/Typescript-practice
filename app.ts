// let a:string = "ali"
// let b:string = "hassannn"

// console.log(a+b)

// let typeAnnotation : string = "Ali Hassan" //type Annotation
// console.log(typeAnnotation)

// let typeInference = "2m" //type interface
// console.log(typeInference)

// let age : any = "323"
// let newage = (age as string).length
// console.log(newage)

//Type Aliases

type CarYear = number
type CarType = string
type CarModel = string
type Car = {
  year: CarYear,
  type: CarType,
  model: CarModel
}

const carYear: CarYear = 2001
const carType: CarType = "Toyota"
const carModel: CarModel = "Corolla"
const car: Car = {
  year: carYear,
  type: carType,
  model: carModel
};
