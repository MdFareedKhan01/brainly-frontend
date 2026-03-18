import Button from "../components/Button"
import { PlusIcon } from "../icons/PlusIcon"
import { ShareIcon } from "../icons/ShareIcon"
import {Card} from "../components/Card"
import { CreateContentModal } from "../components/CreateContentModal"
import { useState } from "react"
import { Sidebar } from "../components/Sidebar"

export function Dashboard() {
  const [modalOpen,setModalOpen] = useState(false);
  return (
    <>
      <div>
            <Sidebar></Sidebar>
            <div className="border-2 border-gray-400 p-4 ml-72 bg-gray-100 min-h-screen">
              <CreateContentModal open={modalOpen} onClose={()=>{setModalOpen(false)}}></CreateContentModal>
                <div className="flex justify-end gap-4">
                  <Button startIcon={<PlusIcon size="md"></PlusIcon>} variant="secondary" size="sm" onClick={()=>{}} text={"Share Brain"}></Button>
                  <Button onClick={()=>{setModalOpen(true)}} startIcon={<ShareIcon size="md"></ShareIcon>} variant="primary" size="sm" text={"Add content"}></Button>
                </div>
              <div className="flex gap-4">
                <Card type="twitter" title="TEST twitter" link="https://twitter.com/username/status/807811447862468608"></Card>
                <Card type="youtube" title="TEST yt" link="https://www.youtube.com/watch?v=39kuh7cYfbA"></Card>
              </div>
            </div>
        </div>
    </>
  )
}

