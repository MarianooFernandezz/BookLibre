import { describe, expect, test } from "vitest"
import { ToastContainer } from "./ToastContainer"
import { toasts } from "./toastStore"
import { render, screen } from "@testing-library/react"

describe("toast tests", () => {
  test("should render toast", () => {
    render(<ToastContainer />)

    toasts.push("test")

    expect(screen.getByTestId("toast")).not.toBeNull()
  })
})
