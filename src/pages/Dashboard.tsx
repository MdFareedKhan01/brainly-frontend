import Button from "../components/Button"
import { PlusIcon } from "../icons/PlusIcon"
import { ShareIcon } from "../icons/ShareIcon"
import {Card} from "../components/Card"
import { CreateContentModal } from "../components/CreateContentModal"
import { useEffect, useState } from "react"
import { Sidebar } from "../components/Sidebar"
import { BE_URL } from "../config"
import axios from "axios"

export function Dashboard() {
  const [username,setUsername] = useState("");
  const [modalOpen,setModalOpen] = useState(false);
  const [content,setContent] = useState([]);
  useEffect(()=>{
    axios.get(BE_URL+"/api/v1/content",{
      headers:{
        "authorization": localStorage.getItem("token")
      }
    }).then(response=>{
      setContent(response.data.content)
      setUsername(response.data.content[0].userId.username)
    })
  },[])
  return (
    <>
      <div>
            <Sidebar username={username}></Sidebar>
            <div className="border-2 border-gray-400 p-4 ml-72 bg-gray-100 min-h-screen">
              <CreateContentModal open={modalOpen} onClose={()=>{setModalOpen(false)}}></CreateContentModal>
                <div className="flex justify-end gap-4">
                  <Button startIcon={<PlusIcon size="md"></PlusIcon>} variant="secondary" size="sm" onClick={async ()=>{
                    const response = await axios.post(BE_URL+"/api/v1/brain/share",{
                      share: true
                    },{
                      headers:{
                        "authorization": localStorage.getItem("token")
                      }
                    })
                    const link = "http://localhost:5173/share/"+response.data.hash;
                    alert(link);
                  }} text={"Share Brain"}></Button>
                  <Button onClick={()=>{setModalOpen(true)}} startIcon={<ShareIcon size="md"></ShareIcon>} variant="primary" size="sm" text={"Add content"}></Button>
                </div>
              <div className="flex gap-4 flex-wrap">
                {content.map(({type,link,title})=>
                  <Card
                  type={type} 
                  link={link} 
                  title={title}>
                  </Card>
                )}
              </div>
            </div>
        </div>
    </>
  )
}

