import React, { createContext, useState, ReactNode } from 'react'
import { View, ActivityIndicator } from 'react-native'

interface LoaderContextProps {
  showLoader: () => void
  hideLoader: () => void
  isLoading: boolean
}

export const LoaderContext = createContext<LoaderContextProps>({
  showLoader: () => {},
  hideLoader: () => {},
  isLoading: false
})

export const LoaderProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false)
  const showLoader = () => setIsLoading(true)
  const hideLoader = () => setIsLoading(false)

  return (
    <LoaderContext.Provider value={{ showLoader, hideLoader, isLoading }}>
      {children}
      {isLoading && (
        <View className='absolute top-0 left-0 right-0 bottom-0 items-center justify-center bg-black/40'>
          <View className='rounded-2xl bg-[#16302B] p-6'>
            <ActivityIndicator size='large' color='#FF7A33' />
          </View>
        </View>
      )}
    </LoaderContext.Provider>
  )
}
