package com.demo.Resource_service.Service;

import com.demo.Resource_service.Dto.ResourceRequest;
import com.demo.Resource_service.Dto.ResourceResponse;
import com.demo.Resource_service.Entity.BookableResource;
import com.demo.Resource_service.Repository.ResourceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ResourceCatalogService {

    private final ResourceRepository resourceRepository;

    @Transactional(readOnly = true)
    public List<ResourceResponse> list(boolean includeInactive) {
        List<BookableResource> resources = includeInactive
                ? resourceRepository.findAllByOrderByNameAsc()
                : resourceRepository.findByActiveTrueOrderByNameAsc();
        return resources.stream().map(ResourceResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public ResourceResponse get(Long id) {
        return ResourceResponse.from(find(id));
    }

    @Transactional
    public ResourceResponse create(ResourceRequest request) {
        BookableResource resource = new BookableResource();
        apply(resource, request);
        resource.setActive(true);
        return ResourceResponse.from(resourceRepository.saveAndFlush(resource));
    }

    @Transactional
    public ResourceResponse update(Long id, ResourceRequest request) {
        BookableResource resource = find(id);
        apply(resource, request);
        if (request.getActive() != null) {
            resource.setActive(request.getActive());
        }
        return ResourceResponse.from(resourceRepository.saveAndFlush(resource));
    }

    @Transactional
    public ResourceResponse updateHourlyRate(Long id, BigDecimal hourlyRate) {
        BookableResource resource = find(id);
        resource.setHourlyRate(hourlyRate);
        return ResourceResponse.from(resourceRepository.save(resource));
    }

    @Transactional
    public void deactivate(Long id) {
        BookableResource resource = find(id);
        resource.setActive(false);
        resourceRepository.save(resource);
    }

    @Transactional
    public void delete(Long id) {
        BookableResource resource = find(id);
        resourceRepository.delete(resource);
        resourceRepository.flush();
    }

    private BookableResource find(Long id) {
        return resourceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Resource not found"));
    }

    private void apply(BookableResource resource, ResourceRequest request) {
        resource.setName(request.getName().trim());
        resource.setType(request.getType());
        resource.setLocation(request.getLocation().trim());
        resource.setCapacity(request.getCapacity());
        resource.setDescription(request.getDescription());
        resource.setImageUrl(request.getImageUrl());
        if (request.getHourlyRate() != null) {
            resource.setHourlyRate(request.getHourlyRate());
        } else if (resource.getId() == null) {
            resource.setHourlyRate(BigDecimal.ZERO);
        }
    }

}
