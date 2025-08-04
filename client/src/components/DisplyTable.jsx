import React from 'react'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { AnimatePresence, motion } from "framer-motion"
const DisplyTable = ({data,column}) => {

    const table = useReactTable({
    data,
    columns:column,
    getCoreRowModel: getCoreRowModel(),
  })


  return (
     <div className="p-2">
      <motion.table className='w-full p-0 border-collapse'>
        <thead className='bg-black text-white'>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              
                <th>Sr No.</th>
              
              {headerGroup.headers.map(header => (
                <th key={header.id} className='border whitespace-nowrap'>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row,index) => (
            <motion.tr key={row.id} initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}>
                  <AnimatePresence> 
              <td className='border px-2 py-1'>{index+1}</td>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className='border px-2 py-1 whitespace-nowrap'>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
              </AnimatePresence>

            </motion.tr>
          ))}
        </tbody>
        
      </motion.table>
      <div className="h-4" />
    </div>
  )
}

export default DisplyTable
