//Abstracción de una clase

//Shapes

interface Shape {
  area(): number //Metodos
  perimeter(): number //Metodos
}

class Circle implements Shape {
  constructor(private radius: number) {}

  area(): number {
    return Math.PI * this.radius * this.radius
  }

  perimeter(): number {
    return 2 * Math.PI * this.radius
  }

  newMetodh(): number {
    //Esto no funciona porque this.area es un metodo, no un numero
    // return this.area
    return this.radius * this.area()
  }
}

class Rectangle implements Shape {
  constructor(
    private width: number,
    private height: number,
  ) {}

  area(): number {
    return this.width * this.height
  }

  perimeter(): number {
    return 2 * (this.width + this.height)
  }
}

function newRectangle(rectangle: Shape): number {
  return rectangle.perimeter()
}

function newShape(shape: Shape): number {
  return shape.area()
}

//Esto es lo que usarian los demas dev, esto es abstracion
const circle: Circle = new Circle(5)
const rectangle: Rectangle = new Rectangle(3, 4)
console.log(newShape(circle))
console.log(newRectangle(rectangle))

//Ejemplo "Real de abstraccion"

const now = new Date()

const currentYear = now.getFullYear()
const currentMonth = now.getMonth()
const currentDate = now.getDate()

console.log(currentYear)
console.log(currentMonth)
console.log(currentDate)
