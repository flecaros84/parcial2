// src/hooks/useCart.spec.js
// Prueba de useCart que cubre:
// - Prueba de gestión del estado del carrito

import { renderHook, act } from "@testing-library/react";
import useCart from "./useCart";

describe("Hook useCart - Gestión del estado", () => {
  it("agrega un producto correctamente al carrito", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.add("PLN-0001", 1);
    });

    expect(result.current.items.length).toBe(1);
    expect(result.current.items[0].productId).toBe("PLN-0001");
  });

  it("elimina un producto correctamente", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.add("PLN-0001", 1);
      result.current.remove("PLN-0001");
    });

    expect(result.current.items.length).toBe(0);
  });
});
