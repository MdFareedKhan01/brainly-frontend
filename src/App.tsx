import Button from "./components/Button"
import { PlusIcon } from "./icons/PlusIcon"
import { ShareIcon } from "./icons/ShareIcon"

function App() {
  
  return (
    <>
      <Button startIcon={<PlusIcon size="md"></PlusIcon>} variant="secondary" size="sm" onClick={()=>{}} text={"Share"}></Button>
      <Button startIcon={<ShareIcon size="md"></ShareIcon>} variant="primary" size="sm" onClick={()=>{}} text={"Add content"}></Button>
    </>
  )
}

export default App
