
import { ReactNode } from "react"

type Prop = {
  children: ReactNode
  warna: string
  ukuran: string
}

  

export const Judul = ({ children, warna, ukuran }: Prop) => {
  return (
    <div>
      <h1 className={`text-${ukuran}xl
      font-bold text-${warna}bg-red-800`}>{children}</h1>
    </div>
  )

}