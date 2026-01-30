import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchDiamonds,
  createDiamond,
  clearSelected,
  clearError,
} from "../store/slices/diamondsSlice";

export function useDiamonds() {
  const dispatch = useAppDispatch();
  const { list, selected, loading, error } = useAppSelector((s) => s.diamonds);

  const load = useCallback(() => dispatch(fetchDiamonds()), [dispatch]);
  const create = useCallback(
    (payload: { name: string; description?: string; basePrice: number; imageUrl?: string }) =>
      dispatch(createDiamond(payload)),
    [dispatch]
  );

  return {
    diamonds: list,
    selected,
    loading,
    error,
    fetchDiamonds: load,
    createDiamond: create,
    clearSelected: () => dispatch(clearSelected()),
    clearError: () => dispatch(clearError()),
  };
}
