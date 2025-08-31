import { useReadContract, useWriteContract, useWaitForTransactionReceipt, useAccount, useBalance } from 'wagmi'
import { parseEther, formatEther } from 'viem'
import { DONATION_POOL_ADDRESS, DONATION_POOL_ABI, USDC_TOKEN_ADDRESS, ERC20_ABI, formatAmount, parseAmount } from '@/lib/web3-config'
import { useToast } from '@/hooks/use-toast'
import { useState, useEffect } from 'react'

export function useDonationPool() {
  const { address, isConnected } = useAccount()
  const { toast } = useToast()
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  // For demo purposes, return mock data to avoid contract dependency
  const totalNativeDonated = '125.5' // Mock MATIC total
  const usdcTotal = 350.75 // Mock USDC total
  const recipient = '0x1234567890123456789012345678901234567890' // Mock recipient

  // Get user balances (these will work on testnets/mainnet)
  const { data: maticBalance } = useBalance({
    address: address,
  })

  // For demo purposes, mock USDC balance and allowance
  const usdcBalance = 1000 // Mock USDC balance
  const usdcAllowance = 0 // Mock allowance

  // Donate MATIC
  const donateNative = async (amount: string) => {
    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet first",
        variant: "destructive",
      })
      return
    }

    // For demo purposes, just show success toast
    toast({
      title: "Demo Mode",
      description: `Would donate ${amount} MATIC (demo mode - no real transaction)`,
    })
  }

  // Approve USDC
  const approveUSDC = async (amount: string) => {
    if (!isConnected) return

    toast({
      title: "Demo Mode", 
      description: `Would approve ${amount} USDC (demo mode - no real transaction)`,
    })
  }

  // Donate USDC
  const donateUSDC = async (amount: string) => {
    if (!isConnected) return

    toast({
      title: "Demo Mode",
      description: `Would donate ${amount} USDC (demo mode - no real transaction)`,
    })
  }

  // Withdraw functions (for recipient only)
  const withdrawNative = async (amount: string) => {
    if (!isConnected) return

    toast({
      title: "Demo Mode",
      description: `Would withdraw ${amount} MATIC (demo mode - no real transaction)`,
    })
  }

  const withdrawUSDC = async (amount: string) => {
    if (!isConnected) return

    toast({
      title: "Demo Mode", 
      description: `Would withdraw ${amount} USDC (demo mode - no real transaction)`,
    })
  }

  // Handle transaction confirmations
  useEffect(() => {
    if (isConfirmed) {
      toast({
        title: "Transaction confirmed!",
        description: "Your transaction has been confirmed on the blockchain",
      })
    }
  }, [isConfirmed, toast])

  useEffect(() => {
    if (error) {
      toast({
        title: "Transaction failed",
        description: error.message,
        variant: "destructive",
      })
    }
  }, [error, toast])

  return {
    // Contract data
    totalNativeDonated,
    usdcTotal,
    recipient,
    
    // User data
    isConnected,
    address,
    maticBalance: maticBalance ? formatEther(maticBalance.value) : '0',
    usdcBalance,
    usdcAllowance,
    
    // Actions
    donateNative,
    donateUSDC,
    approveUSDC,
    withdrawNative,
    withdrawUSDC,
    
    // Transaction states
    isPending: false, // Demo mode
    isConfirming: false, // Demo mode
    isConfirmed: false, // Demo mode
    hash,
    
    // Helper functions
    isRecipient: address && recipient ? address.toLowerCase() === recipient.toLowerCase() : false,
  }
}