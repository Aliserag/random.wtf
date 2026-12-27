import { useAccount, useWalletClient } from 'wagmi';
import { wagmiConfig } from '../config/wagmi';

// The connected wallet, but only while it is on Flow. On any other network the
// transaction would cost gas there and leave no record of the draw.
export function useFlowWallet() {
  const { data: walletClient } = useWalletClient();
  const { chainId } = useAccount();
  return chainId === wagmiConfig.chains[0].id ? walletClient : undefined;
}
