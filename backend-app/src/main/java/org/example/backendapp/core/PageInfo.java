package org.example.backendapp.core;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PageInfo {
    private Integer pageNumber;
    private Integer pageSize;
    private boolean estaOrdenado;
}
