package org.example.backendapp.core;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class Pagination<T> {
    private List<T> items;
    private PageInfo pageInfo;
    private int totalPages;
    private int totalItems;
    private int numeroItems;
}
