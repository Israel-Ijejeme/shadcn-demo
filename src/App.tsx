import React from 'react'
import { Button } from './components/ui/button'
import { ChevronRightIcon } from "lucide-react"

const App = () => {
  return (
    <div className='bg-zinc-400 text-foreground p-10'>
      <Button variant={'destructive'}>
        Button
        <ChevronRightIcon/>
      </Button>
    </div>
  )
}

export default App