package backend.controller;

import backend.model.Item;
import backend.repository.ItemRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/items")
public class ItemController {

    private final ItemRepository itemRepo;

    public ItemController(ItemRepository itemRepo) {
        this.itemRepo = itemRepo;
    }

    @GetMapping
    public List<Item> getItems(@RequestParam(required=false) String category,
                               @RequestParam(required=false) Double minPrice,
                               @RequestParam(required=false) Double maxPrice) {
        List<Item> items = itemRepo.findAll();
        if(category != null) items = items.stream().filter(i -> i.getCategory().equalsIgnoreCase(category)).toList();
        if(minPrice != null) items = items.stream().filter(i -> i.getPrice() >= minPrice).toList();
        if(maxPrice != null) items = items.stream().filter(i -> i.getPrice() <= maxPrice).toList();
        return items;
    }

    @PostMapping
    public Item addItem(@RequestBody Item item) {
        return itemRepo.save(item);
    }

    @PutMapping("/{id}")
    public Item updateItem(@PathVariable Long id, @RequestBody Item updatedItem) {
        return itemRepo.findById(id).map(item -> {
            item.setName(updatedItem.getName());
            item.setPrice(updatedItem.getPrice());
            item.setCategory(updatedItem.getCategory());
            return itemRepo.save(item);
        }).orElseThrow();
    }

    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable Long id) {
        itemRepo.deleteById(id);
    }
}
