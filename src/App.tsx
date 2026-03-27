import Text from "./components/text";
import TrashIcon from "./assets/icons/trash.svg?react"

export default function App() {
  return (
    <div>
      <Text className="text-pink-base">Olá mundo</Text>
      <TrashIcon className="fill-pink-base" />
    </div>
  )
}