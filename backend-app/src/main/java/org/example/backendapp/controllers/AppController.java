package org.example.backendapp.controllers;

import org.example.backendapp.core.Pagination;
import org.example.backendapp.models.Bus;
import org.example.backendapp.services.IBusService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class AppController {

    private final IBusService busService;

    public AppController(IBusService busService) {
        this.busService = busService;
    }

    @GetMapping("/bus/list")
    public ResponseEntity<List<Bus>> getBuses() {
        List<Bus> buses = this.busService.buses();
        return ResponseEntity.ok(buses);
    }

    @GetMapping("/bus")
    public Pagination<Bus> getBuses(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "busId") String sortBy,
            @RequestParam(defaultValue = "asc") String direction
    ) {
        return this.busService.buses(page, size, sortBy, direction);
    }

    @GetMapping("/bus/{id}")
    public ResponseEntity<Bus> getBus(@PathVariable int id) {
        return ResponseEntity.ok(this.busService.getById(id));
    }
}
