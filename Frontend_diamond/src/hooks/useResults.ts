// import { useCallback } from "react";
// import { useAppDispatch, useAppSelector } from "../store/hooks";
// import { fetchMyResults, clearResultsError } from "../store/slices/resultsSlice";

// export function useResults() {
//   const dispatch = useAppDispatch();
//   const { list, loading, error } = useAppSelector((s) => s.results);

//   const load = useCallback(() => dispatch(fetchMyResults()), [dispatch]);

//   return {
//     results: list,
//     loading,
//     error,
//     fetchMyResults: load,
//     clearError: () => dispatch(clearResultsError()),
//   };
// }


import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchMyResults } from "../store/slices/resultsSlice";

export function useResults() {
  const dispatch = useAppDispatch();
  const { list: results, loading, error } = useAppSelector((s) => s.results);

  const fetchResults = useCallback(() => {
    dispatch(fetchMyResults());
  }, [dispatch]);

  return {
    results,
    loading,
    error,
    fetchMyResults: fetchResults,
  };
}
