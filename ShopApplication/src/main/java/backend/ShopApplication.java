package backend;

import backend.model.Item;
import backend.model.User;
import backend.repository.ItemRepository;
import backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class ShopApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShopApplication.class, args);
    }
 

    

    @Bean
    CommandLineRunner init(ItemRepository itemRepo, UserRepository userRepo, PasswordEncoder encoder) {
        return args -> {
            if (itemRepo.count() == 0) {
                itemRepo.save(new Item("Basic T-Shirt", "Comfortable cotton", "Clothing", 299, ""));
                itemRepo.save(new Item("Running Shoes", "Lightweight running shoes", "Footwear", 1999, ""));
                itemRepo.save(new Item("Wireless Headphones", "Bluetooth over-ear", "Electronics", 2499, ""));
            }
            if (!userRepo.existsByUsername("test")) {
                userRepo.save(new User("test", encoder.encode("test123"), "ROLE_USER"));
            }
        };
    }
}
