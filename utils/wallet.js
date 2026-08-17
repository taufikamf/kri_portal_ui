export const getAddressByWalletType = (addresses, wallet_type) => {
  return addresses.find((address) => address.wallet_type === wallet_type);
};
