package com.sweetshop.backend.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.sweetshop.backend.model.Sweet;
import com.sweetshop.backend.repository.SweetRepository;
import com.sweetshop.backend.repository.UserRepository;
import com.sweetshop.backend.security.AuthTokenFilter;
import com.sweetshop.backend.security.JwtUtils;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
// New Import for Spring Boot 3.4+
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.FilterType;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = SweetController.class,
        excludeFilters = @ComponentScan.Filter(type = FilterType.ASSIGNABLE_TYPE, classes = AuthTokenFilter.class))
@AutoConfigureMockMvc(addFilters = false)
class SweetControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private SweetRepository sweetRepository;

    @MockitoBean
    private UserRepository userRepository;

    @MockitoBean
    private JwtUtils jwtUtils;

    @Autowired
    private ObjectMapper objectMapper;

    private Sweet sampleSweet;

    @BeforeEach
    void setUp() {
        sampleSweet = new Sweet("Test Choco", "Candy", BigDecimal.valueOf(2.50), 10);
        sampleSweet.setId(1L);
    }

    @Test
    void shouldReturnAllSweets() throws Exception {
        when(sweetRepository.findAll()).thenReturn(Arrays.asList(sampleSweet));

        mockMvc.perform(get("/api/sweets"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Test Choco"));
    }

    @Test
    void shouldAddSweet() throws Exception {
        when(sweetRepository.save(any(Sweet.class))).thenReturn(sampleSweet);

        mockMvc.perform(post("/api/sweets")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sampleSweet)))
                .andExpect(status().isOk());
    }

    @Test
    void shouldPurchaseSweet_Success() throws Exception {
        when(sweetRepository.findById(1L)).thenReturn(Optional.of(sampleSweet));
        when(sweetRepository.save(any(Sweet.class))).thenAnswer(i -> i.getArguments()[0]);

        mockMvc.perform(post("/api/sweets/1/purchase"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.quantity").value(9));
    }

    @Test
    void shouldFailPurchase_WhenOutOfStock() throws Exception {
        sampleSweet.setQuantity(0);
        when(sweetRepository.findById(1L)).thenReturn(Optional.of(sampleSweet));

        mockMvc.perform(post("/api/sweets/1/purchase"))
                // FIXED: Now we expect a 400 Bad Request instead of a crash
                .andExpect(status().isBadRequest())
                .andExpect(status().reason("Out of Stock"));
    }
}