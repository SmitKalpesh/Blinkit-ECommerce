import React, { useEffect, useState } from 'react'
import UploadSubCategoryModel from '../components/UploadSubCategoryModel'
import toast from 'react-hot-toast'
import Axios from '../utils/axios.js'
import { MdOutlineEdit } from "react-icons/md";
import { IoTrashBin } from "react-icons/io5";
import EditSubCategory from '../components/EditSubCategory.jsx';
import SummaryApi from '../common/SummaryApi.js'
import ConfirmBox from '../components/ConfirmBox.jsx';
import DisplyTable from '../components/DisplyTable.jsx'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { div, img } from 'framer-motion/client'
import ViewImage from '../components/ViewImage.jsx'
import { AnimatePresence } from 'framer-motion'


const SubCategoryPage = () => {
const [openAddSubCategory,setopenAddSubCategory]=useState(false)
const [data,setdata]=useState([])
const [loading,setloading]=useState(false)
const columnHelper = createColumnHelper()
const [imageUrl,setImageUrl]=useState("")
const [openedit,setopenedit]=useState(false)
const [editdata,seteditdata]=useState({
  _id:""
})

const [deleteSubCategory,setdeleteSubCategory]=useState({
  _id:""
})

const [openConfirmBox,setopenConfirmBox]=useState(false)

const fetchSubCategoryData=async()=>{
  try {
    setloading(true)
    const response=await Axios({
      ...SummaryApi.getSubCategory
    })
    const {data:responseData}=response

    if(responseData.success){
      setdata(responseData.data)
    }
  } catch (error) {
    toast.error("error ")
  }
  finally{
    setloading(false)
  }
}

useEffect(()=>{
  fetchSubCategoryData()
},[])

  const column=[
      columnHelper.accessor('name',{
        header:'Name'
      }),
      columnHelper.accessor('image',{
        header:'Image',
        cell:(row)=>{
          
          return <div className='flex items-center justify-center'>
            
            <img src={row.row.original.image} alt='' className='w-8 h-8 cursor-pointer' onClick={()=>{
              setImageUrl(row.row.original.image)
            }} />
          </div>
        }
      }),
      
       columnHelper.accessor('category',{
        header:'Category',
        cell:(row)=>{
           
            return(
              <>
              {
                row.row.original.category.map((c,index)=>{
                  return(
                    <p key={c._id} className='shadow-md px-1 inline'>{c.name}</p>
                  )
                })
              }
              </>
            )
          
        
        }
      }),

      columnHelper.accessor("_id",{
        header: "Action",
        cell:(row)=>{
          return(
            <div className='flex items-center justify-center gap-3'>
              <button className='p-2 text-green-500 hover:bg-green-200 hover:rounded-full' onClick={()=>{setopenedit(true),
                seteditdata(row.row.original)}
              }><MdOutlineEdit size={19}/></button>
              <button className='p-2 text-red-600 hover:bg-red-200 hover:rounded-full' onClick={()=>{setopenConfirmBox(true),
                setdeleteSubCategory(row.row.original)}}><IoTrashBin size={19}/></button>
            </div>
          )
        }
      })
      
  ]

  const handleDeleteSubCategory=async()=>{
          try {
            const response=await Axios({
              ...SummaryApi.deleteSubCategory,
              data:deleteSubCategory
            })

            const {data:responseData}=response
            if(responseData.success){
              toast.success(responseData.message)
              fetchSubCategoryData()
              setopenConfirmBox(false)
              setdeleteSubCategory({_id:""})
            }

          } catch (error) {
            toast.error(error.message)
          }
  }

  return (
     <section>
      <div className='p-2 bg-white shadow-md flex items-center justify-between'>
        <h2 className='font-semibold'>Sub Category</h2>
        <button onClick={()=>{setopenAddSubCategory(true)}} className="text-sm border border-primary-200 hover:bg-primary-200 px-2 py-1 rounded">Add Sub Category</button>
      </div>

      <div className='overflow-auto w-full max-w-[95vw]'>
        <DisplyTable data={data} column={column}/>
      </div>

      {
        openAddSubCategory && (
          <UploadSubCategoryModel
          close={()=>setopenAddSubCategory(false)} data={fetchSubCategoryData}
          />
        )
      }
      <AnimatePresence>
      {
        imageUrl &&(
             <ViewImage url={imageUrl} close={()=>setImageUrl("")}/>
        )
       
      }
      {
        openedit &&
        <EditSubCategory data={editdata} close={()=>setopenedit(false)} fetchData={fetchSubCategoryData}/>
      }

      {
        openConfirmBox &&(
          <ConfirmBox cancel={()=>setopenConfirmBox(false)} close={()=>setopenConfirmBox(false)} confirm={handleDeleteSubCategory}/>
        )
      }
      </AnimatePresence>
    </section>
  )
}

export default SubCategoryPage
