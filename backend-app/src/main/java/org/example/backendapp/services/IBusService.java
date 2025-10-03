package org.example.backendapp.services;

import org.example.backendapp.core.Pagination;
import org.example.backendapp.models.Bus;

import java.util.List;

public interface IBusService {

    List<Bus> buses();

    Pagination<Bus> buses(int page, int size, String sort, String direction);

    Bus getById(int id);
}
