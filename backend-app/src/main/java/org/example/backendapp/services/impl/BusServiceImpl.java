package org.example.backendapp.services.impl;

import org.example.backendapp.core.PageInfo;
import org.example.backendapp.core.Pagination;
import org.example.backendapp.models.Bus;
import org.example.backendapp.repositories.BusRepository;
import org.example.backendapp.services.IBusService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BusServiceImpl implements IBusService {

    private final BusRepository busRepository;

    public BusServiceImpl(BusRepository busRepository) {
        this.busRepository = busRepository;
    }

    @Override
    public List<Bus> buses() {
        return this.busRepository.findAll();
    }

    @Override
    public Pagination<Bus> buses(int page, int size, String sortBy, String direction) {

        Sort sort = direction.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
                    Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Bus> busPage = this.busRepository.findAll(pageable);

        PageInfo pageInfo = new PageInfo(
                busPage.getNumber(),
                busPage.getSize(),
                busPage.getSort().isSorted()
        );
        return new Pagination<>(
                busPage.getContent(),
                pageInfo,
                busPage.getTotalPages(),
                (int) busPage.getTotalElements(),
                busPage.getNumberOfElements()
        );
    }

    @Override
    public Bus getById(int id) {
        return this.busRepository.findByBusId(Long.valueOf(id));
    }
}
