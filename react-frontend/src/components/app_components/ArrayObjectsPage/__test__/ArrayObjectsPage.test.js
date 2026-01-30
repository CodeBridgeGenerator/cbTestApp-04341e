import React from "react";
import { render, screen } from "@testing-library/react";

import ArrayObjectsPage from "../ArrayObjectsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders arrayObjects page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ArrayObjectsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("arrayObjects-datatable")).toBeInTheDocument();
    expect(screen.getByRole("arrayObjects-add-button")).toBeInTheDocument();
});
